import { Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';

@Injectable()
export class BranchReplenishmentSnapshotService {
  async upsertTransferProfitSnapshots(
    tx: EntityManager,
    request: BranchReplenishmentRequest,
    lines: BranchReplenishmentRequestLine[],
    status: 'approved' | 'delivered',
    transferDate: Date,
  ): Promise<void> {
    for (const line of lines) {
      const qty = Number(line.fulfilledQuantity ?? line.approvedQuantity ?? line.requestedQuantity ?? 0);
      if (!Number.isFinite(qty) || qty <= 0) continue;

      const warehouseUnitCost = Number(line.warehouseUnitCost ?? 0);
      const branchUnitSalePrice = Number(line.branchSaleUnitPrice ?? line.transferUnitPrice ?? 0);
      const totalCost = Number((qty * warehouseUnitCost).toFixed(2));
      const totalSale = Number((qty * branchUnitSalePrice).toFixed(2));
      const transferProfit = Number((totalSale - totalCost).toFixed(2));
      const productName = await this.findProductName(tx, Number(line.bookVariantId));

      await tx.query(
        `INSERT INTO transfer_profit_snapshot (
          transfer_date, request_id, request_number, request_line_id, branch_id, book_variant_id,
          product_name, quantity, warehouse_unit_cost, branch_unit_sale_price, total_cost,
          total_sale, transfer_profit, status, is_active, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, true, NOW()
        )
        ON CONFLICT (request_line_id)
        DO UPDATE SET
          transfer_date = EXCLUDED.transfer_date,
          request_id = EXCLUDED.request_id,
          request_number = EXCLUDED.request_number,
          branch_id = EXCLUDED.branch_id,
          book_variant_id = EXCLUDED.book_variant_id,
          product_name = EXCLUDED.product_name,
          quantity = EXCLUDED.quantity,
          warehouse_unit_cost = EXCLUDED.warehouse_unit_cost,
          branch_unit_sale_price = EXCLUDED.branch_unit_sale_price,
          total_cost = EXCLUDED.total_cost,
          total_sale = EXCLUDED.total_sale,
          transfer_profit = EXCLUDED.transfer_profit,
          status = EXCLUDED.status,
          is_active = true,
          updated_at = NOW()`,
        [
          transferDate.toISOString(),
          request.id,
          request.requestNumber,
          line.id,
          request.branchId,
          line.bookVariantId,
          productName,
          qty,
          warehouseUnitCost,
          branchUnitSalePrice,
          totalCost,
          totalSale,
          transferProfit,
          status,
        ],
      );
    }
  }

  private async findProductName(tx: EntityManager, bookVariantId: number): Promise<string | null> {
    const productRows = await tx.query<Array<{ productName: string | null }>>(
      `SELECT COALESCE(
          NULLIF(b.product_name, ''),
          NULLIF(b.title, ''),
          NULLIF(bv.code::text, ''),
          NULLIF(bv.barcode, '')
        ) AS "productName"
       FROM book_variant bv
       LEFT JOIN book b ON b.id = bv.book_id
       WHERE bv.id = $1
       LIMIT 1`,
      [bookVariantId],
    );
    return productRows[0]?.productName ?? null;
  }
}
