import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateBranchReplenishmentRequestDto } from '../dto/create-branch-replenishment-request.dto';
import { UpdateBranchReplenishmentRequestDto } from '../dto/update-branch-replenishment-request.dto';
import { BranchReplenishmentRequestResponseDto } from '../dto/branch-replenishment-response.dto';
import { BranchReplenishmentRequest } from '../entities/branch-replenishment-request.entity';
import { buildNextBranchReplenishmentNumber } from '../helpers/branch-replenishment-number.helper';
import { toBranchReplenishmentResponse } from '../transformers/branch-replenishment.transformer';
import { BranchReplenishmentBaseService } from './branch-replenishment-base.service';
import { recreateApprovedArtifacts } from './replenishment-create/branch-replenishment-artifacts.helper';
import { groupReplenishmentLines } from './replenishment-create/branch-replenishment-line-group.helper';
import { safeDeleteByRequestId } from './replenishment-create/branch-replenishment-db.helper';
import { resolveWholesalePrices } from './replenishment-create/branch-replenishment-wholesale-price.helper';

@Injectable()
export class BranchReplenishmentCreateService extends BranchReplenishmentBaseService {
  async create(
    branchId: number,
    dto: CreateBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    await this.ensureActiveBranch(branchId);
    await this.assertActiveBookVariants((dto.lines ?? []).map((line) => line.bookVariantId));

    const requestNumber = await this.allocateNextRequestNumber();
    const originType = dto.originType ?? 'branch_request';
    const requestedByBranchUserId =
      dto.requestedByBranchUserId?.trim() ||
      (originType === 'branch_request' ? actorUserId : undefined);

    const request = await this.requestRepo.save(
      this.requestRepo.create({
        requestNumber,
        branchId,
        sourceWarehouseId: dto.sourceWarehouseId,
        status: 'submitted',
        originType,
        requestedByUserId: requestedByBranchUserId || actorUserId,
        requestedByBranchUserId,
        createdByWarehouseUserId:
          originType === 'warehouse_direct_sale' ? actorUserId : undefined,
        requestedAt: new Date(),
        notes: dto.notes?.trim() || undefined,
      }),
    );

    const grouped = groupReplenishmentLines(
      (dto.lines ?? []).map((line) => ({
        bookVariantId: Number(line.bookVariantId),
        requestedQuantity: Number(line.requestedQuantity),
        transferUnitPrice:
          line.transferUnitPrice == null ? undefined : Number(line.transferUnitPrice),
        branchSaleUnitPrice:
          line.branchSaleUnitPrice == null ? undefined : Number(line.branchSaleUnitPrice),
      })),
    );
    if (grouped.size === 0) {
      throw new BadRequestException('At least one line with positive quantity is required');
    }

    const wholesalePriceMap = await resolveWholesalePrices(
      this.requestRepo,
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

    return this.findOneResponse(request.id);
  }

  async updateSubmitted(
    id: number,
    dto: UpdateBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    this.ensureStatus(request, ['submitted', 'approved'], 'update');
    const isApprovedEdit = request.status === 'approved';

    const sourceWarehouseId = Number(dto.sourceWarehouseId ?? request.sourceWarehouseId);
    if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
      throw new BadRequestException('sourceWarehouseId must be a positive integer');
    }

    const nextLinesInput = (dto.lines ?? []).map((line) => ({
      bookVariantId: Number(line.bookVariantId),
      requestedQuantity: Number(line.requestedQuantity),
      transferUnitPrice:
        line.transferUnitPrice == null ? undefined : Number(line.transferUnitPrice),
      branchSaleUnitPrice:
        line.branchSaleUnitPrice == null ? undefined : Number(line.branchSaleUnitPrice),
    }));
    if (nextLinesInput.length === 0) {
      throw new BadRequestException("Kamida bitta mahsulot bo'lishi kerak");
    }
    await this.assertActiveBookVariants(nextLinesInput.map((line) => line.bookVariantId));

    const grouped = groupReplenishmentLines(nextLinesInput);
    if (grouped.size === 0) {
      throw new BadRequestException('At least one line with positive quantity is required');
    }

    const wholesalePriceMap = await resolveWholesalePrices(
      this.requestRepo,
      sourceWarehouseId,
      [...grouped.keys()],
    );

    await this.requestRepo.manager.transaction(async (tx) => {
      const requestRepo = tx.getRepository(BranchReplenishmentRequest);
      const txRequest = await requestRepo.findOne({ where: { id: request.id, isActive: true } });
      if (!txRequest) throw new BadRequestException('Replenishment request not found during update');
      this.ensureStatus(txRequest, ['submitted', 'approved'], 'update');

      txRequest.sourceWarehouseId = sourceWarehouseId;
      if (dto.notes !== undefined) txRequest.notes = dto.notes?.trim() || undefined;
      await requestRepo.save(txRequest);

      await safeDeleteByRequestId(tx, 'transfer_profit_snapshot', 'request_id = $1', id);
      await safeDeleteByRequestId(tx, 'stock_movement', "source_id = $1 AND source_type = 'branch_replenishment'", id);
      await safeDeleteByRequestId(tx, 'inventory_movement', "source_id = $1 AND source_type = 'branch_replenishment'", id);
      await safeDeleteByRequestId(tx, 'financial_transaction', "reference_id = $1 AND reference_type = 'branch_replenishment'", id);
      await tx.query(`DELETE FROM branch_replenishment_request_line WHERE request_id = $1`, [id]);

      for (const [bookVariantId, groupedLine] of grouped.entries()) {
        const defaultPrice = wholesalePriceMap.get(bookVariantId) ?? null;
        const transferUnitPrice = groupedLine.transferUnitPrice ?? defaultPrice;
        const branchSaleUnitPrice =
          groupedLine.branchSaleUnitPrice ??
          (transferUnitPrice != null && transferUnitPrice > 0 ? transferUnitPrice : null);
        await tx.query(
          `INSERT INTO branch_replenishment_request_line
            (request_id, book_variant_id, requested_quantity, approved_quantity, transfer_unit_price, branch_sale_unit_price, "isActive", "createdAt", "updatedAt", "createdBy", "updatedBy")
           VALUES
            ($1, $2, $3, $4, $5, $6, true, NOW(), NOW(), $7, $7)`,
          [
            id,
            bookVariantId,
            groupedLine.quantity,
            isApprovedEdit ? groupedLine.quantity : null,
            transferUnitPrice == null ? null : transferUnitPrice.toFixed(2),
            branchSaleUnitPrice == null ? null : branchSaleUnitPrice.toFixed(2),
            actorUserId,
          ],
        );
      }

      if (isApprovedEdit) {
        await recreateApprovedArtifacts(tx, {
          requestId: id,
          requestNumber: request.requestNumber,
          branchId: request.branchId,
          sourceWarehouseId,
          actorUserId,
          approvedByUserId: request.approvedByUserId ?? actorUserId,
          approvedAt: request.approvedAt ?? new Date(),
        });
      }
    });

    return this.findOneResponse(id);
  }

  private async allocateNextRequestNumber(): Promise<string> {
    const year = new Date().getFullYear();
    const countThisYear = await this.requestRepo
      .createQueryBuilder('req')
      .where('EXTRACT(YEAR FROM req."createdAt") = :year', { year })
      .getCount();

    for (let offset = 0; offset < 10000; offset += 1) {
      const requestNumber = buildNextBranchReplenishmentNumber(year, countThisYear + offset);
      const duplicate = await this.requestRepo.findOne({
        where: { requestNumber, isActive: true },
      });
      if (!duplicate) return requestNumber;
    }

    throw new BadRequestException('Request number yaratib bo‘lmadi, qayta urinib ko‘ring');
  }

  private async findOneResponse(id: number): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    const lines = await this.findLines(id);
    return toBranchReplenishmentResponse(request, lines);
  }
}
