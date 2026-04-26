import type { QueryRunner } from 'typeorm';

export type StockMovementParams = {
  userId: string;
  warehouseId: number;
  bookVariantId: number;
  sourceId: number;
  sourceLineId?: number;
  stockLotId?: number;
  lotNumber?: string;
  quantity: number;
  unitCost?: number;
  movedAt: Date;
  notes?: string;
  counterpartyType?: 'supplier' | 'customer' | 'employee' | 'branch';
  counterpartyId?: number;
};

export async function syncStockLotOwnership(params: {
  qr: QueryRunner;
  stockLotId: number;
  warehouseId: number;
  userId: string;
}): Promise<void> {
  const { qr, stockLotId, warehouseId, userId } = params;
  const updated = (await qr.query(
    `
    UPDATE stock_lot_ownership
    SET owner_type = 'warehouse',
        owner_id = $1,
        "updatedAt" = NOW(),
        "updatedBy" = $2
    WHERE stock_lot_id = $3
      AND "isActive" = true
    RETURNING id
    `,
    [warehouseId, userId, stockLotId],
  )) as Array<{ id: number | string }>;

  if (updated.length > 0) return;

  await qr.query(
    `
    INSERT INTO stock_lot_ownership
      (stock_lot_id, owner_type, owner_id, "isActive", "createdAt", "updatedAt", "createdBy")
    VALUES
      ($1, 'warehouse', $2, true, NOW(), NOW(), $3)
    `,
    [stockLotId, warehouseId, userId],
  );
}

export async function insertStockMovement(
  qr: QueryRunner,
  params: StockMovementParams,
): Promise<void> {
  const quantity = Number(params.quantity ?? 0);
  if (!Number.isFinite(quantity) || quantity <= 0) return;

  const unitCost = Number(params.unitCost ?? 0);
  const normalizedUnitCost = Number.isFinite(unitCost) && unitCost > 0 ? unitCost : 0;
  const amountInUzs = normalizedUnitCost * quantity;

  await qr.query(
    `
    INSERT INTO stock_movement
      (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,
       stock_lot_id, lot_number, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,
       counterparty_type, counterparty_id, moved_at, notes,
       "isActive", "createdAt", "updatedAt", "createdBy")
    VALUES
      ($1, $2, 'IN', 'purchase_receipt', $3, $4,
       $5, $6, $7, $8, 'UZS', 1, $9,
       $10, $11, $12, $13,
       true, NOW(), NOW(), $14)
    `,
    [
      Number(params.warehouseId ?? 1) > 0 ? Number(params.warehouseId) : 1,
      params.bookVariantId,
      params.sourceId,
      params.sourceLineId ?? null,
      params.stockLotId ?? null,
      params.lotNumber ?? null,
      quantity.toFixed(3),
      normalizedUnitCost > 0 ? normalizedUnitCost.toFixed(2) : null,
      amountInUzs > 0 ? amountInUzs.toFixed(2) : null,
      params.counterpartyType ?? null,
      params.counterpartyId ?? null,
      params.movedAt,
      params.notes ?? null,
      params.userId,
    ],
  );
}

export function buildReceiptLotNumber(
  receivedAt: Date,
  bookVariantId: number,
): string {
  const year = receivedAt.getFullYear();
  const month = String(receivedAt.getMonth() + 1).padStart(2, '0');
  const day = String(receivedAt.getDate()).padStart(2, '0');
  const hour = String(receivedAt.getHours()).padStart(2, '0');
  const minute = String(receivedAt.getMinutes()).padStart(2, '0');
  const second = String(receivedAt.getSeconds()).padStart(2, '0');
  return `${year}${month}${day}-${hour}${minute}${second}-${bookVariantId}`;
}
