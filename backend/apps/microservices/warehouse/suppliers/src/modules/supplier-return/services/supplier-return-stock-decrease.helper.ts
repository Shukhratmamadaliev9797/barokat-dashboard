import { BadRequestException } from '@nestjs/common';
import type { SupplierReturn } from '../entities/supplier-return.entity';
import type { SupplierReturnLine } from '../entities/supplier-return-line.entity';

type SqlQuery = (sql: string, params?: unknown[]) => Promise<unknown>;

export async function decreaseStockForSupplierReturn(params: {
  item: SupplierReturn;
  lines: SupplierReturnLine[];
  query: SqlQuery;
}): Promise<void> {
  const { item, lines, query } = params;
  for (const line of lines) {
    const variantId = Number(line.bookVariantId ?? 0);
    const returnQty = Number(line.quantity ?? 0);
    if (!variantId || !Number.isFinite(returnQty) || returnQty <= 0) continue;
    const totalRows = (await query(
      `
        SELECT COALESCE(SUM(quantity), 0)::numeric AS total
        FROM stock_lot
        WHERE "isActive" = true
          AND book_variant_id = $1
          AND quantity > 0
      `,
      [variantId],
    )) as Array<{ total: number | string }>;
    const totalAvailable = Number(totalRows?.[0]?.total ?? 0);
    if (totalAvailable < returnQty) {
      throw new BadRequestException(`Qoldiq yetarli emas: ${line.productName}`);
    }
  }

  for (const line of lines) {
    const variantId = Number(line.bookVariantId ?? 0);
    let remaining = Number(line.quantity ?? 0);
    if (!variantId || !Number.isFinite(remaining) || remaining <= 0) continue;

    const lotRows = (await query(
      `
        SELECT id, quantity, cost_price AS "costPrice", lot_number AS "lotNumber"
        FROM stock_lot
        WHERE "isActive" = true
          AND book_variant_id = $1
          AND quantity > 0
        ORDER BY received_at ASC, id ASC
      `,
      [variantId],
    )) as Array<{
      id: number | string;
      quantity: number | string;
      costPrice: number | string | null;
      lotNumber: string | null;
    }>;

    for (const lot of lotRows) {
      if (remaining <= 0) break;
      const currentQty = Number(lot.quantity ?? 0);
      if (!Number.isFinite(currentQty) || currentQty <= 0) continue;

      const deduct = Math.min(currentQty, remaining);
      const nextQty = currentQty - deduct;
      await query(
        `
          UPDATE stock_lot
          SET quantity = $1,
              "updatedAt" = NOW()
          WHERE id = $2
        `,
        [nextQty, lot.id],
      );

      await insertStockMovementForSupplierReturn(query, {
        userId: 'system',
        warehouseId: 1,
        bookVariantId: variantId,
        direction: 'OUT',
        sourceType: 'supplier_return',
        sourceId: item.id,
        sourceLineId: Number(line.id ?? 0) || undefined,
        stockLotId: Number(lot.id),
        lotNumber: lot.lotNumber ?? undefined,
        quantity: deduct,
        unitCost: Number(lot.costPrice ?? 0),
        movedAt: item.returnDate ?? new Date(),
        notes: `Taminotchiga tovar qaytarish #${item.documentNumber}`,
        counterpartyType: 'supplier',
        counterpartyId: item.supplierId,
      });

      remaining -= deduct;
    }
  }
}

async function insertStockMovementForSupplierReturn(
  query: SqlQuery,
  params: {
    userId: string;
    warehouseId: number;
    bookVariantId: number;
    direction: 'IN' | 'OUT';
    sourceType: 'supplier_return';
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
  },
): Promise<void> {
  const quantity = Number(params.quantity ?? 0);
  if (!Number.isFinite(quantity) || quantity <= 0) return;

  const unitCost = Number(params.unitCost ?? 0);
  const normalizedUnitCost =
    Number.isFinite(unitCost) && unitCost > 0 ? unitCost : 0;
  const amountInUzs = normalizedUnitCost * quantity;

  await query(
    `
      INSERT INTO stock_movement
        (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,
         stock_lot_id, lot_number, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,
         counterparty_type, counterparty_id, moved_at, notes,
         "isActive", "createdAt", "updatedAt", "createdBy")
      VALUES
        ($1, $2, $3, $4, $5, $6,
         $7, $8, $9, $10, 'UZS', 1, $11,
         $12, $13, $14, $15,
         true, NOW(), NOW(), $16)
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
      amountInUzs > 0 ? amountInUzs.toFixed(2) : null,
      params.counterpartyType ?? null,
      params.counterpartyId ?? null,
      params.movedAt,
      params.notes ?? null,
      params.userId,
    ],
  );
}
