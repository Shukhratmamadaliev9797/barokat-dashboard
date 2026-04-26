import { BadRequestException } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { OnlineOrderLine } from '../entities/online-order-line.entity';

export async function consumeWarehouseStockOnPaid(
  manager: EntityManager,
  orderId: number,
): Promise<void> {
  await manager.transaction(async (tx) => {
    const lines = await tx
      .getRepository(OnlineOrderLine)
      .find({ where: { orderId, isActive: true }, order: { id: 'ASC' } });

    if (lines.length === 0) {
      throw new BadRequestException('Buyurtma satrlari topilmadi');
    }

    for (const line of lines) {
      let remaining = Number(line.quantity ?? 0);
      if (!Number.isFinite(remaining) || remaining <= 0) continue;

      const lots = await tx.query<
        Array<{
          id: number | string;
          quantity: number | string;
          costPrice: number | string;
        }>
      >(
        `SELECT sl.id, sl.quantity, sl.cost_price AS "costPrice"
         FROM stock_lot sl
         WHERE sl.book_variant_id = $1
           AND sl."isActive" = true
           AND COALESCE(sl.quantity, 0) > 0
         ORDER BY sl.received_at ASC, sl.id ASC
         FOR UPDATE`,
        [line.bookVariantId],
      );

      for (const lot of lots) {
        if (remaining <= 0) break;

        const lotId = Number(lot.id ?? 0);
        const lotQty = Number(lot.quantity ?? 0);
        if (!Number.isInteger(lotId) || lotId <= 0) continue;
        if (!Number.isFinite(lotQty) || lotQty <= 0) continue;

        const takeQty = Math.min(lotQty, remaining);
        const nextQty = lotQty - takeQty;
        const unitCost = Number(lot.costPrice ?? 0);
        const normalizedUnitCost =
          Number.isFinite(unitCost) && unitCost > 0 ? unitCost : 0;
        const amountInUzs =
          normalizedUnitCost > 0 ? normalizedUnitCost * takeQty : 0;

        await tx.query(
          `UPDATE stock_lot
           SET quantity = $1, "updatedAt" = NOW()
           WHERE id = $2`,
          [nextQty, lotId],
        );

        await tx.query(
          `INSERT INTO stock_movement
             (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,
              stock_lot_id, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,
              moved_at, notes, "isActive", "createdAt", "updatedAt", "createdBy")
           VALUES
             ($1, $2, 'OUT', 'sale', $3, $4, $5, $6, $7, 'UZS', 1, $8,
              NOW(), $9, true, NOW(), NOW(), 'system')`,
          [
            1,
            Number(line.bookVariantId),
            Number(orderId),
            Number(line.id),
            lotId,
            Number(takeQty).toFixed(3),
            normalizedUnitCost > 0 ? normalizedUnitCost.toFixed(2) : null,
            amountInUzs > 0 ? amountInUzs.toFixed(2) : null,
            `Online order #${orderId} paid - stock out`,
          ],
        );
        remaining -= takeQty;
      }

      if (remaining > 0) {
        throw new BadRequestException(
          `Variant ${line.bookVariantId} uchun qoldiq yetarli emas (yetishmayapti: ${remaining})`,
        );
      }
    }
  });
}

export async function reverseWarehouseStockOnPaidCancel(
  manager: EntityManager,
  orderId: number,
): Promise<void> {
  return reverseWarehouseStockOnPaid(manager, orderId, 'cancel');
}

export async function reverseWarehouseStockOnRefundReceived(
  manager: EntityManager,
  orderId: number,
): Promise<void> {
  return reverseWarehouseStockOnPaid(manager, orderId, 'refund');
}

async function reverseWarehouseStockOnPaid(
  manager: EntityManager,
  orderId: number,
  reason: 'cancel' | 'refund',
): Promise<void> {
  const contextLabel =
    reason === 'refund' ? 'qaytarib olish' : 'bekor qilish';
  const movementNote =
    reason === 'refund'
      ? `Online order #${orderId} refund received - stock reverse`
      : `Online order #${orderId} cancelled - stock reverse`;

  await manager.transaction(async (tx) => {
    const outRows = await tx.query<
      Array<{
        id: number | string;
        stockLotId: number | string | null;
        bookVariantId: number | string;
        quantity: number | string;
        unitCost: number | string | null;
        amountInUzs: number | string | null;
        warehouseId: number | string | null;
      }>
    >(
      `SELECT sm.id, sm.stock_lot_id AS "stockLotId", sm.book_variant_id AS "bookVariantId",
              sm.quantity, sm.unit_cost AS "unitCost", sm.amount_in_uzs AS "amountInUzs",
              sm.warehouse_id AS "warehouseId"
       FROM stock_movement sm
       WHERE sm.source_type = 'sale'
         AND sm.source_id = $1
         AND sm.direction = 'OUT'
         AND sm."isActive" = true
       ORDER BY sm.id DESC
       FOR UPDATE`,
      [Number(orderId)],
    );

    if (outRows.length === 0) {
      throw new BadRequestException(
        `${contextLabel} uchun ombor harakati topilmadi`,
      );
    }

    for (const outRow of outRows) {
      const stockLotId =
        outRow.stockLotId === null ? null : Number(outRow.stockLotId);
      const bookVariantId = Number(outRow.bookVariantId ?? 0);
      const qty = Number(outRow.quantity ?? 0);
      const warehouseId = Number(outRow.warehouseId ?? 1);
      if (!Number.isFinite(qty) || qty <= 0) continue;

      if (Number.isInteger(stockLotId) && Number(stockLotId) > 0) {
        await tx.query(
          `UPDATE stock_lot
           SET quantity = COALESCE(quantity, 0) + $1, "updatedAt" = NOW()
           WHERE id = $2`,
          [qty, Number(stockLotId)],
        );
      }

      await tx.query(
        `INSERT INTO stock_movement
           (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,
            stock_lot_id, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,
            moved_at, notes, "isActive", "createdAt", "updatedAt", "createdBy")
         VALUES
           ($1, $2, 'IN', 'sale', $3, NULL, $4, $5, $6, 'UZS', 1, $7,
            NOW(), $8, true, NOW(), NOW(), 'system')`,
        [
          Number.isFinite(warehouseId) && warehouseId > 0 ? warehouseId : 1,
          Number.isFinite(bookVariantId) && bookVariantId > 0
            ? bookVariantId
            : null,
          Number(orderId),
          Number.isInteger(stockLotId) && Number(stockLotId) > 0
            ? Number(stockLotId)
            : null,
          Number(qty).toFixed(3),
          outRow.unitCost != null ? Number(outRow.unitCost).toFixed(2) : null,
          outRow.amountInUzs != null
            ? Number(outRow.amountInUzs).toFixed(2)
            : null,
          movementNote,
        ],
      );

      await tx.query(
        `UPDATE stock_movement
         SET "isActive" = false,
             "updatedAt" = NOW(),
             notes = COALESCE(notes, '') || ' [reversed]'
         WHERE id = $1`,
        [Number(outRow.id)],
      );
    }
  });
}
