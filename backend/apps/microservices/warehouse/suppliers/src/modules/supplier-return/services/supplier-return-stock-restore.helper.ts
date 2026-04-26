import type { SupplierReturn } from '../entities/supplier-return.entity';

type SqlExecutor = {
  query: (sql: string, params?: unknown[]) => Promise<unknown>;
};

export async function restoreStockForSupplierReturnDelete(params: {
  item: SupplierReturn;
  manager: SqlExecutor;
}): Promise<void> {
  const { item, manager } = params;
  const movementRows = (await manager.query(
    `
      SELECT
        stock_lot_id AS "stockLotId",
        book_variant_id AS "bookVariantId",
        quantity,
        unit_cost AS "unitCost",
        lot_number AS "lotNumber"
      FROM stock_movement
      WHERE source_type = 'supplier_return'
        AND source_id = $1
        AND direction = 'OUT'
      ORDER BY id ASC
    `,
    [item.id],
  )) as Array<{
    stockLotId: number | string | null;
    bookVariantId: number | string | null;
    quantity: number | string | null;
    unitCost: number | string | null;
    lotNumber: string | null;
  }>;

  if (movementRows.length === 0) {
    for (const line of item.lines ?? []) {
      const variantId = Number(line.bookVariantId ?? 0);
      const quantity = Number(line.quantity ?? 0);
      const unitCost = Number(line.price ?? 0);
      if (!variantId || !Number.isFinite(quantity) || quantity <= 0) continue;
      await createStockLotForRestore(manager, {
        bookVariantId: variantId,
        quantity,
        unitCost,
        supplierId: item.supplierId,
        receivedAt: item.returnDate ?? new Date(),
      });
    }
    return;
  }

  for (const movement of movementRows) {
    const quantity = Number(movement.quantity ?? 0);
    if (!Number.isFinite(quantity) || quantity <= 0) continue;

    const stockLotId = Number(movement.stockLotId ?? 0);
    if (stockLotId > 0) {
      const updatedRows = (await manager.query(
        `
          UPDATE stock_lot
          SET quantity = COALESCE(quantity, 0) + $1,
              "updatedAt" = NOW()
          WHERE id = $2
          RETURNING id
        `,
        [Math.round(quantity), stockLotId],
      )) as Array<{ id: number | string }>;
      if (updatedRows.length > 0) continue;
    }

    const variantId = Number(movement.bookVariantId ?? 0);
    const unitCost = Number(movement.unitCost ?? 0);
    if (!variantId) continue;
    await createStockLotForRestore(manager, {
      bookVariantId: variantId,
      quantity,
      unitCost,
      lotNumber: movement.lotNumber ?? undefined,
      supplierId: item.supplierId,
      receivedAt: item.returnDate ?? new Date(),
    });
  }
}

async function createStockLotForRestore(
  manager: SqlExecutor,
  params: {
    bookVariantId: number;
    quantity: number;
    unitCost?: number;
    lotNumber?: string;
    supplierId: number;
    receivedAt: Date;
  },
): Promise<void> {
  const quantity = Number(params.quantity ?? 0);
  if (!Number.isFinite(quantity) || quantity <= 0) return;

  const rawUnitCost = Number(params.unitCost ?? 0);
  const unitCost =
    Number.isFinite(rawUnitCost) && rawUnitCost > 0 ? rawUnitCost : 0;

  const insertedRows = (await manager.query(
    `
      INSERT INTO stock_lot
        (book_variant_id, quantity, cost_price, wholesale_price, sale_price, retail_price,
         received_at, supplier_id, purchase_receipt_id, lot_number, "isActive", "createdAt", "updatedAt")
      VALUES
        ($1, $2, $3, $3, $3, $3, $4, $5, NULL, $6, true, NOW(), NOW())
      RETURNING id
    `,
    [
      params.bookVariantId,
      Math.round(quantity),
      unitCost.toFixed(2),
      params.receivedAt,
      params.supplierId,
      params.lotNumber ?? null,
    ],
  )) as Array<{ id: string | number }>;

  const stockLotId = Number(insertedRows?.[0]?.id ?? 0);
  if (stockLotId <= 0) return;

  await manager.query(
    `
      INSERT INTO stock_lot_ownership
        (stock_lot_id, owner_type, owner_id, "isActive", "createdAt", "updatedAt")
      VALUES
        ($1, 'warehouse', 1, true, NOW(), NOW())
    `,
    [stockLotId],
  );
}
