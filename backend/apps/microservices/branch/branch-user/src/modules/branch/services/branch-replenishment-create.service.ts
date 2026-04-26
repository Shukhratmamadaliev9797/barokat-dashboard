import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateBranchReplenishmentRequestDto } from '../dto/create-branch-replenishment-request.dto';
import { BranchReplenishmentRequestResponseDto } from '../dto/branch-replenishment-response.dto';
import { buildNextBranchReplenishmentNumber } from '../helpers/branch-replenishment-number.helper';
import { toBranchReplenishmentResponse } from '../transformers/branch-replenishment.transformer';
import { BranchReplenishmentBaseService } from './branch-replenishment-base.service';

@Injectable()
export class BranchReplenishmentCreateService extends BranchReplenishmentBaseService {
  async create(
    branchId: number,
    dto: CreateBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    await this.ensureActiveBranch(branchId);
    await this.assertActiveBookVariants((dto.lines ?? []).map((line) => line.bookVariantId));

    const year = new Date().getFullYear();
    const countThisYear = await this.requestRepo
      .createQueryBuilder('req')
      .where('EXTRACT(YEAR FROM req."createdAt") = :year', { year })
      .getCount();
    const requestNumber = buildNextBranchReplenishmentNumber(year, countThisYear);

    const duplicate = await this.requestRepo.findOne({
      where: { requestNumber, isActive: true },
    });
    if (duplicate) {
      throw new BadRequestException(`Request number ${requestNumber} already exists`);
    }

    const request = await this.requestRepo.save(
      this.requestRepo.create({
        requestNumber,
        branchId,
        sourceWarehouseId: dto.sourceWarehouseId,
        status: 'submitted',
        requestedByUserId: actorUserId,
        requestedAt: new Date(),
        notes: dto.notes?.trim() || undefined,
      }),
    );

    const grouped = new Map<
      number,
      { quantity: number; transferUnitPrice: number | null; branchSaleUnitPrice: number | null }
    >();
    for (const line of dto.lines ?? []) {
      const variantId = Number(line.bookVariantId);
      const qty = Number(line.requestedQuantity);
      if (!Number.isInteger(variantId) || variantId <= 0) continue;
      if (!Number.isInteger(qty) || qty <= 0) continue;
      const transferUnitPriceRaw = Number(line.transferUnitPrice);
      const transferUnitPrice =
        Number.isFinite(transferUnitPriceRaw) && transferUnitPriceRaw >= 0
          ? Number(transferUnitPriceRaw.toFixed(2))
          : null;
      const branchSaleUnitPriceRaw = Number(line.branchSaleUnitPrice);
      const branchSaleUnitPrice =
        Number.isFinite(branchSaleUnitPriceRaw) && branchSaleUnitPriceRaw >= 0
          ? Number(branchSaleUnitPriceRaw.toFixed(2))
          : null;
      const current = grouped.get(variantId) ?? {
        quantity: 0,
        transferUnitPrice: null,
        branchSaleUnitPrice: null,
      };
      current.quantity += qty;
      if (transferUnitPrice != null) current.transferUnitPrice = transferUnitPrice;
      if (branchSaleUnitPrice != null) current.branchSaleUnitPrice = branchSaleUnitPrice;
      grouped.set(variantId, current);
    }

    if (grouped.size === 0) {
      throw new BadRequestException('At least one line with positive quantity is required');
    }

    const wholesalePriceMap = await this.resolveWholesalePrices(
      dto.sourceWarehouseId,
      [...grouped.keys()],
    );

    await this.lineRepo.save(
      [...grouped.entries()].map(([bookVariantId, groupedLine]) => {
        const transferUnitPrice =
          groupedLine.transferUnitPrice ?? wholesalePriceMap.get(bookVariantId) ?? null;
        const branchSaleUnitPrice =
          groupedLine.branchSaleUnitPrice ??
          (transferUnitPrice != null && transferUnitPrice > 0 ? transferUnitPrice : null);
        return this.lineRepo.create({
          requestId: request.id,
          bookVariantId,
          requestedQuantity: groupedLine.quantity,
          transferUnitPrice: transferUnitPrice == null ? null : transferUnitPrice.toFixed(2),
          branchSaleUnitPrice:
            branchSaleUnitPrice == null ? null : branchSaleUnitPrice.toFixed(2),
        });
      }),
    );

    const lines = await this.findLines(request.id);
    return toBranchReplenishmentResponse(request, lines);
  }

  private async resolveWholesalePrices(
    sourceWarehouseId: number,
    variantIds: number[],
  ): Promise<Map<number, number>> {
    if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
      throw new BadRequestException('sourceWarehouseId must be a positive integer');
    }
    if (variantIds.length === 0) return new Map<number, number>();

    const rows = await this.requestRepo.manager.query<
      Array<{ bookVariantId: number | string; wholesalePrice: number | string | null }>
    >(
      `
      SELECT DISTINCT ON (sl.book_variant_id)
        sl.book_variant_id AS "bookVariantId",
        COALESCE(sl.wholesale_price, 0) AS "wholesalePrice"
      FROM stock_lot sl
      INNER JOIN stock_lot_ownership slo
        ON slo.stock_lot_id = sl.id
       AND slo."isActive" = true
       AND slo.owner_type = 'warehouse'
       AND slo.owner_id = $1
      WHERE sl."isActive" = true
        AND sl.book_variant_id = ANY($2::int[])
      ORDER BY sl.book_variant_id, sl.received_at DESC, sl.id DESC
      `,
      [sourceWarehouseId, variantIds],
    );

    const map = new Map<number, number>();
    for (const row of rows) {
      const variantId = Number(row.bookVariantId);
      const wholesalePrice = Number(row.wholesalePrice ?? 0);
      if (!Number.isInteger(variantId) || variantId <= 0) continue;
      if (!Number.isFinite(wholesalePrice) || wholesalePrice <= 0) continue;
      map.set(variantId, Number(wholesalePrice.toFixed(2)));
    }
    return map;
  }
}
