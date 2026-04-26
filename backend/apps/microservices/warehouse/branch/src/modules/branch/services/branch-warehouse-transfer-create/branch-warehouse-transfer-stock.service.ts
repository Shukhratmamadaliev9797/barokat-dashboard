import { BadRequestException } from '@nestjs/common';
import { EntityManager } from 'typeorm';

export async function consumeTransferSourceStockLots(
  tx: EntityManager,
  sourceWarehouseId: number,
  transferNumber: string,
  lines: Array<{ bookVariantId: number; quantity: number }>,
): Promise<Map<number, number>> {
  const incomingUnitPriceMap = new Map<number, number>();
  if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
    throw new BadRequestException(
      'sourceWarehouseId must be a positive integer',
    );
  }

  for (const line of lines) {
    let remaining = Number(line.quantity ?? 0);
    if (!Number.isInteger(remaining) || remaining <= 0) continue;

    const lots = await tx.query<
      Array<{
        id: number | string;
        quantity: number | string;
        costPrice: number | string;
      }>
    >(
      `
      SELECT id, quantity, COALESCE(cost_price, 0) AS "costPrice"
      FROM stock_lot
      WHERE "isActive" = true
        AND id IN (
          SELECT slo.stock_lot_id
          FROM stock_lot_ownership slo
          WHERE slo."isActive" = true
            AND slo.owner_type = 'warehouse'
            AND slo.owner_id = $2
        )
        AND book_variant_id = $1
        AND COALESCE(quantity, 0) > 0
      ORDER BY received_at ASC, id ASC
      `,
      [line.bookVariantId, sourceWarehouseId],
    );

    let totalCost = 0;
    let totalTaken = 0;
    for (const lot of lots) {
      if (remaining <= 0) break;
      const lotQty = Number(lot.quantity ?? 0);
      if (!Number.isFinite(lotQty) || lotQty <= 0) continue;

      const takeQty = Math.min(lotQty, remaining);
      totalCost += takeQty * Number(lot.costPrice ?? 0);
      totalTaken += takeQty;
      remaining -= takeQty;

      await tx.query(
        `
        UPDATE stock_lot
        SET quantity = $1,
            "updatedAt" = NOW()
        WHERE id = $2
        `,
        [lotQty - takeQty, Number(lot.id)],
      );
    }

    if (remaining > 0) {
      const requested = Number(line.quantity);
      const available = Math.max(0, requested - remaining);
      throw new BadRequestException(
        `Insufficient source stock for variant ${line.bookVariantId} while transferring ${transferNumber} ` +
          `(sourceWarehouseId=${sourceWarehouseId}, requested=${requested}, available=${available}, shortfall=${remaining})`,
      );
    }

    if (totalTaken > 0) {
      incomingUnitPriceMap.set(
        line.bookVariantId,
        Number((totalCost / totalTaken).toFixed(2)),
      );
    }
  }
  return incomingUnitPriceMap;
}

export async function restoreTransferSourceStockLotsForUpdate(
  tx: EntityManager,
  sourceWarehouseId: number,
  lines: Array<{ bookVariantId: number; quantity: number }>,
): Promise<void> {
  if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
    throw new BadRequestException(
      'sourceWarehouseId must be a positive integer',
    );
  }

  for (const line of lines) {
    const qty = Number(line.quantity ?? 0);
    if (!Number.isInteger(qty) || qty <= 0) continue;

    const lots = await tx.query<Array<{ id: number | string }>>(
      `
      SELECT sl.id
      FROM stock_lot sl
      INNER JOIN stock_lot_ownership slo
        ON slo.stock_lot_id = sl.id
       AND slo."isActive" = true
       AND slo.owner_type = 'warehouse'
       AND slo.owner_id = $2
      WHERE sl."isActive" = true
        AND sl.book_variant_id = $1
      ORDER BY sl.received_at DESC, sl.id DESC
      LIMIT 1
      `,
      [line.bookVariantId, sourceWarehouseId],
    );

    const lotId = Number(lots[0]?.id ?? 0);
    if (!Number.isInteger(lotId) || lotId <= 0) {
      throw new BadRequestException(
        `Stock lot not found for reverse (variant=${line.bookVariantId}, warehouse=${sourceWarehouseId})`,
      );
    }

    await tx.query(
      `
      UPDATE stock_lot
      SET quantity = COALESCE(quantity, 0) + $1,
          "updatedAt" = NOW()
      WHERE id = $2
      `,
      [qty, lotId],
    );
  }
}
