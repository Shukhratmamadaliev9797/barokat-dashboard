import { Injectable } from '@nestjs/common';
import { BranchReplenishmentQueryDto } from '../dto/branch-replenishment-query.dto';
import { BranchReplenishmentRequestResponseDto } from '../dto/branch-replenishment-response.dto';
import { TransferProfitQueryDto } from '../dto/transfer-profit-query.dto';
import { TransferProfitRowResponseDto } from '../dto/transfer-profit-row-response.dto';
import { toBranchReplenishmentResponse } from '../transformers/branch-replenishment.transformer';
import { BranchReplenishmentBaseService } from './branch-replenishment-base.service';

@Injectable()
export class BranchReplenishmentQueryService extends BranchReplenishmentBaseService {
  async findByBranch(
    branchId: number,
    query: BranchReplenishmentQueryDto,
  ): Promise<BranchReplenishmentRequestResponseDto[]> {
    await this.ensureActiveBranch(branchId);
    const where: Record<string, unknown> = { branchId, isActive: true };
    if (query.status && query.status !== 'delivered') {
      where.status = query.status;
    }
    if (query.originType) where.originType = query.originType;

    const requests = await this.requestRepo.find(
      query.status === 'delivered'
        ? {
            where: [
              { ...where, status: 'delivered' },
              { ...where, status: 'fulfilled' as const },
            ],
            order: { id: 'DESC' },
          }
        : {
            where,
            order: { id: 'DESC' },
          },
    );
    if (requests.length === 0) return [];

    const requestIds = requests.map((item) => item.id);
    const lines = await this.lineRepo.find({
      where: requestIds.map((requestId) => ({ requestId, isActive: true })),
      order: { id: 'ASC' },
    });
    const linesByRequest = new Map<number, typeof lines>();
    for (const line of lines) {
      if (!linesByRequest.has(line.requestId)) {
        linesByRequest.set(line.requestId, []);
      }
      linesByRequest.get(line.requestId)?.push(line);
    }

    return requests.map((item) => toBranchReplenishmentResponse(item, linesByRequest.get(item.id) ?? []));
  }

  async findOne(id: number): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    const lines = await this.findLines(request.id);
    return toBranchReplenishmentResponse(request, lines);
  }

  async findTransferProfitSnapshots(
    query: TransferProfitQueryDto,
  ): Promise<TransferProfitRowResponseDto[]> {
    const params: Array<number | string> = [];
    const where: string[] = ['tps.is_active = true'];

    if (query.branchId) {
      params.push(Number(query.branchId));
      where.push(`tps.branch_id = $${params.length}`);
    }
    if (query.dateFrom) {
      params.push(`${query.dateFrom}T00:00:00.000Z`);
      where.push(`tps.transfer_date >= $${params.length}`);
    }
    if (query.dateTo) {
      params.push(`${query.dateTo}T23:59:59.999Z`);
      where.push(`tps.transfer_date <= $${params.length}`);
    }

    const rows = await this.requestRepo.manager.query<
      Array<{
        id: number | string;
        transferDate: Date | string;
        requestId: number | string;
        requestNumber: string | null;
        branchId: number | string;
        branchName: string | null;
        bookVariantId: number | string;
        productName: string | null;
        quantity: string | number;
        warehouseUnitCost: string | number;
        branchUnitSalePrice: string | number;
        totalCost: string | number;
        totalSale: string | number;
        transferProfit: string | number;
        status: string;
      }>
    >(
      `
      SELECT
        tps.id,
        tps.transfer_date AS "transferDate",
        tps.request_id AS "requestId",
        tps.request_number AS "requestNumber",
        tps.branch_id AS "branchId",
        b.name AS "branchName",
        tps.book_variant_id AS "bookVariantId",
        tps.product_name AS "productName",
        tps.quantity,
        tps.warehouse_unit_cost AS "warehouseUnitCost",
        tps.branch_unit_sale_price AS "branchUnitSalePrice",
        tps.total_cost AS "totalCost",
        tps.total_sale AS "totalSale",
        tps.transfer_profit AS "transferProfit",
        tps.status
      FROM transfer_profit_snapshot tps
      LEFT JOIN branch b ON b.id = tps.branch_id AND b."isActive" = true
      WHERE ${where.join(' AND ')}
      ORDER BY tps.transfer_date DESC, tps.id DESC
      LIMIT 5000
      `,
      params,
    );

    return rows.map((row) => ({
      id: Number(row.id),
      transferDate: new Date(row.transferDate).toISOString(),
      requestId: Number(row.requestId),
      requestNumber: row.requestNumber ?? null,
      branchId: Number(row.branchId),
      branchName: row.branchName ?? null,
      bookVariantId: Number(row.bookVariantId),
      productName: row.productName ?? null,
      quantity: String(row.quantity ?? '0'),
      warehouseUnitCost: String(row.warehouseUnitCost ?? '0'),
      branchUnitSalePrice: String(row.branchUnitSalePrice ?? '0'),
      totalCost: String(row.totalCost ?? '0'),
      totalSale: String(row.totalSale ?? '0'),
      transferProfit: String(row.transferProfit ?? '0'),
      status: String(row.status ?? 'approved'),
    }));
  }
}
