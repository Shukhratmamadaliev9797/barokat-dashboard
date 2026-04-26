import { EntityManager } from 'typeorm';

export async function hasConsumedReplenishmentSourceStock(
  tx: EntityManager,
  requestId: number,
): Promise<boolean> {
  const rows = await tx.query<Array<{ id: number | string }>>(
    `
    SELECT id
    FROM stock_movement
    WHERE "isActive" = true
      AND source_type = 'branch_replenishment'
      AND source_id = $1
      AND direction = 'OUT'
    LIMIT 1
    `,
    [requestId],
  );
  return rows.length > 0;
}

export async function restoreConsumedReplenishmentSourceStockLots(
  tx: EntityManager,
  requestId: number,
): Promise<void> {
  const rows = await tx.query<
    Array<{
      id: number | string;
      stockLotId: number | string | null;
      quantity: number | string;
    }>
  >(
    `
    SELECT
      id,
      stock_lot_id AS "stockLotId",
      quantity
    FROM stock_movement
    WHERE "isActive" = true
      AND source_type = 'branch_replenishment'
      AND source_id = $1
      AND direction = 'OUT'
    ORDER BY id DESC
    `,
    [requestId],
  );

  if (rows.length === 0) return;

  for (const row of rows) {
    const lotId = Number(row.stockLotId ?? 0);
    const quantity = Number(row.quantity ?? 0);
    if (!Number.isInteger(lotId) || lotId <= 0) continue;
    if (!Number.isFinite(quantity) || quantity <= 0) continue;

    await tx.query(
      `
      UPDATE stock_lot
      SET quantity = COALESCE(quantity, 0) + $1,
          "updatedAt" = NOW()
      WHERE id = $2
      `,
      [quantity, lotId],
    );
  }

  await tx.query(
    `
    UPDATE stock_movement
    SET "isActive" = false,
        "updatedAt" = NOW()
    WHERE source_type = 'branch_replenishment'
      AND source_id = $1
      AND direction = 'OUT'
      AND "isActive" = true
    `,
    [requestId],
  );
}
