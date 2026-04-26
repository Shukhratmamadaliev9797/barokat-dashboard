import { BadRequestException } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';
import {
  fixed2,
  fixed4,
  normalizeInventoryMovementCurrency,
  round2,
  round4,
  toInt,
  toMoney,
} from './sale-document-posting-math.helper';
import type { InventoryBatchFifoRow } from './sale-document-posting.types';

export function normalizeInventoryBatchUnitCost(batch: InventoryBatchFifoRow): number {
  const unitCost = toMoney(batch.costPrice ?? 0);
  if (unitCost <= 0) {
    throw new BadRequestException(`stock_lot #${toInt(batch.id)} cost_price noto'g'ri`);
  }
  return unitCost;
}

export async function insertInventoryMovement(
  qr: QueryRunner,
  params: {
    userId: string;
    bookVariantId: number;
    direction: 'IN' | 'OUT' | 'RETURN_IN' | 'ADJUSTMENT';
    sourceType: 'purchase_receipt' | 'sale' | 'sale_return' | 'manual';
    sourceId: number;
    sourceLineId?: number;
    batchId?: number | null;
    quantity: number;
    unitCost?: number;
    currency: 'UZS' | 'USD';
    exchangeRate?: number;
    amountInUzs?: number;
    movedAt: Date;
    notes?: string;
  },
): Promise<void> {
  const normalizedQuantity = Number(params.quantity ?? 0);
  const normalizedUnitCost = params.unitCost == null ? null : Number(params.unitCost);
  const normalizedAmountInUzs = params.amountInUzs == null
    ? normalizedUnitCost != null
      ? round2(normalizedUnitCost * normalizedQuantity)
      : null
    : Number(params.amountInUzs);
  const stockDirection = params.direction === 'OUT' ? 'OUT' : 'IN';

  await qr.query(
    `INSERT INTO inventory_movement
      (book_variant_id, direction, source_type, source_id, source_line_id, batch_id,
       quantity, unit_cost, currency, exchange_rate, amount_in_uzs, moved_at, notes,
       "isActive", "createdAt", "updatedAt", "createdBy")
     VALUES
      ($1, $2, $3, $4, $5, $6,
       $7, $8, $9, $10, $11, $12, $13,
       true, NOW(), NOW(), $14)`,
    [
      params.bookVariantId,
      params.direction,
      params.sourceType,
      params.sourceId,
      params.sourceLineId ?? null,
      params.batchId ?? null,
      normalizedQuantity,
      params.unitCost == null ? null : fixed2(params.unitCost),
      normalizeInventoryMovementCurrency(params.currency),
      fixed4(round4(params.exchangeRate ?? 1)),
      params.amountInUzs == null ? null : fixed2(params.amountInUzs),
      params.movedAt,
      params.notes ?? null,
      params.userId,
    ],
  );

  const stockLotMeta = params.batchId
    ? ((await qr.query(
        `SELECT
           sl.lot_number AS "lotNumber",
           COALESCE((
             SELECT owner_id
             FROM stock_lot_ownership
             WHERE stock_lot_id = sl.id
               AND owner_type = 'warehouse'
               AND "isActive" = true
             ORDER BY id DESC
             LIMIT 1
           ), 1) AS "warehouseId"
         FROM stock_lot sl
         WHERE sl.id = $1
         LIMIT 1`,
        [params.batchId],
      )) as Array<{ lotNumber: string | null; warehouseId: number | string }>)
    : [];
  const warehouseId = Number(stockLotMeta[0]?.warehouseId ?? 1);
  const lotNumber = stockLotMeta[0]?.lotNumber ?? null;

  await qr.query(
    `INSERT INTO stock_movement
      (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,
       stock_lot_id, lot_number, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,
       moved_at, notes, "isActive", "createdAt", "updatedAt", "createdBy")
     VALUES
      ($1, $2, $3, $4, $5, $6,
       $7, $8, $9, $10, $11, $12, $13,
       $14, $15, true, NOW(), NOW(), $16)`,
    [
      warehouseId > 0 ? warehouseId : 1,
      params.bookVariantId,
      stockDirection,
      params.sourceType,
      params.sourceId,
      params.sourceLineId ?? null,
      params.batchId ?? null,
      lotNumber,
      normalizedQuantity.toFixed(3),
      normalizedUnitCost == null ? null : fixed2(normalizedUnitCost),
      normalizeInventoryMovementCurrency(params.currency),
      fixed4(round4(params.exchangeRate ?? 1)),
      normalizedAmountInUzs == null ? null : fixed2(normalizedAmountInUzs),
      params.movedAt,
      params.notes ?? null,
      params.userId,
    ],
  );
}
