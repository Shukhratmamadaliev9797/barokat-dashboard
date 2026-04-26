import type { QueryRunner } from 'typeorm';
import { StockMovementParams } from './cash-flow.types';

export async function insertCashFlowStockMovement(
  qr: QueryRunner,
  params: StockMovementParams,
): Promise<void> {
  const quantity = Number(params.quantity ?? 0);
  if (!Number.isFinite(quantity) || quantity <= 0) return;

  const unitCost = Number(params.unitCost ?? 0);
  const exchangeRate = Number(params.exchangeRate ?? 1);
  const normalizedUnitCost =
    Number.isFinite(unitCost) && unitCost > 0 ? unitCost : 0;
  const normalizedExchangeRate =
    Number.isFinite(exchangeRate) && exchangeRate > 0 ? exchangeRate : 1;
  const amountInUzs = normalizedUnitCost * quantity * normalizedExchangeRate;

  await qr.query(
    `
    INSERT INTO stock_movement
      (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,
       stock_lot_id, lot_number, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,
       counterparty_type, counterparty_id, moved_at, notes,
       "isActive", "createdAt", "updatedAt", "createdBy")
    VALUES
      ($1, $2, $3, $4, $5, $6,
       $7, $8, $9, $10, $11, $12, $13,
       $14, $15, $16, $17,
       true, NOW(), NOW(), $18)
    `,
    [
      Number(params.warehouseId ?? 1) > 0 ? Number(params.warehouseId) : 1,
      params.bookVariantId,
      params.direction,
      params.sourceType,
      params.sourceId,
      params.sourceLineId ?? null,
      params.stockLotId ?? null,
      params.lotNumber ?? null,
      quantity.toFixed(3),
      normalizedUnitCost > 0 ? normalizedUnitCost.toFixed(2) : null,
      params.currency ?? 'UZS',
      normalizedExchangeRate.toFixed(4),
      amountInUzs > 0 ? amountInUzs.toFixed(2) : null,
      params.counterpartyType ?? null,
      params.counterpartyId ?? null,
      params.movedAt,
      params.notes ?? null,
      params.userId,
    ],
  );
}
