import { BadRequestException, Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';

type PriceMeta = {
  costPrice: number;
  supplierPrice: number;
  wholesalePrice: number;
  salePrice: number;
  retailPrice: number;
};

@Injectable()
export class BranchReplenishmentStockLotService {
  async consumeSourceStockLots(
    tx: EntityManager,
    sourceWarehouseId: number,
    requestMeta: {
      requestId: number;
      requestNumber: string;
      branchId: number;
      movedAt: Date;
      actorUserId: string;
    },
    lines: Array<{ bookVariantId: number; quantity: number }>,
  ): Promise<Map<number, PriceMeta>> {
    if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
      throw new BadRequestException('sourceWarehouseId must be a positive integer');
    }

    const transferUnitPriceMap = new Map<number, PriceMeta>();
    for (const line of lines) {
      let remaining = Number(line.quantity);
      const lots = await tx.query<
        Array<{
          id: number | string;
          quantity: number | string;
          lotNumber: string | null;
          costPrice: number | string;
          supplierPrice: number | string;
          wholesalePrice: number | string;
          salePrice: number | string;
          retailPrice: number | string;
        }>
      >(
        `SELECT id, quantity,
                lot_number AS "lotNumber",
                COALESCE(cost_price, 0) AS "costPrice",
                COALESCE(supplier_price, cost_price, 0) AS "supplierPrice",
                COALESCE(wholesale_price, 0) AS "wholesalePrice",
                COALESCE(sale_price, 0) AS "salePrice",
                COALESCE(retail_price, 0) AS "retailPrice"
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
         ORDER BY received_at ASC, id ASC`,
        [line.bookVariantId, sourceWarehouseId],
      );

      const totals = { cost: 0, supplier: 0, wholesale: 0, sale: 0, retail: 0, taken: 0 };
      for (const lot of lots) {
        if (remaining <= 0) break;
        const lotQty = Number(lot.quantity ?? 0);
        if (!Number.isFinite(lotQty) || lotQty <= 0) continue;

        const takeQty = Math.min(lotQty, remaining);
        totals.cost += takeQty * Number(lot.costPrice ?? 0);
        totals.supplier += takeQty * Number(lot.supplierPrice ?? lot.costPrice ?? 0);
        totals.wholesale += takeQty * Number(lot.wholesalePrice ?? 0);
        totals.sale += takeQty * Number(lot.salePrice ?? 0);
        totals.retail += takeQty * Number(lot.retailPrice ?? 0);
        totals.taken += takeQty;
        remaining -= takeQty;

        await tx.query(`UPDATE stock_lot SET quantity = $1, "updatedAt" = NOW() WHERE id = $2`, [lotQty - takeQty, Number(lot.id)]);

        const lotId = Number(lot.id);
        const lotCost = Number(lot.costPrice ?? 0);
        const normalizedUnitCost =
          Number.isFinite(lotCost) && lotCost > 0 ? lotCost : 0;
        const normalizedAmountInUzs = Number(
          (normalizedUnitCost * takeQty).toFixed(2),
        );

        await tx.query(
          `
          INSERT INTO stock_movement
            (warehouse_id, book_variant_id, direction, source_type, source_id, source_line_id,
             stock_lot_id, lot_number, quantity, unit_cost, currency, exchange_rate, amount_in_uzs,
             counterparty_type, counterparty_id, moved_at, notes,
             "isActive", "createdAt", "updatedAt", "createdBy")
          VALUES
            ($1, $2, 'OUT', 'branch_replenishment', $3, NULL,
             $4, $5, $6, $7, 'UZS', 1, $8,
             'branch', $9, $10, $11,
             true, NOW(), NOW(), $12)
          `,
          [
            sourceWarehouseId,
            line.bookVariantId,
            requestMeta.requestId,
            Number.isInteger(lotId) && lotId > 0 ? lotId : null,
            lot.lotNumber ?? null,
            takeQty.toFixed(3),
            normalizedUnitCost > 0 ? normalizedUnitCost.toFixed(2) : null,
            normalizedAmountInUzs > 0 ? normalizedAmountInUzs.toFixed(2) : null,
            requestMeta.branchId,
            requestMeta.movedAt,
            `Fillial so'rovi #${requestMeta.requestNumber} bo'yicha ombordan jo'natma`,
            requestMeta.actorUserId || 'system',
          ],
        );
      }

      if (remaining > 0) {
        const requested = Number(line.quantity);
        const available = Math.max(0, requested - remaining);
        throw new BadRequestException(
          `Insufficient source stock for variant ${line.bookVariantId} while fulfilling ${requestMeta.requestNumber} ` +
            `(sourceWarehouseId=${sourceWarehouseId}, requested=${requested}, available=${available}, shortfall=${remaining})`,
        );
      }

      if (totals.taken > 0) {
        transferUnitPriceMap.set(line.bookVariantId, {
          costPrice: Number((totals.cost / totals.taken).toFixed(2)),
          supplierPrice: Number((totals.supplier / totals.taken).toFixed(2)),
          wholesalePrice: Number((totals.wholesale / totals.taken).toFixed(2)),
          salePrice: Number((totals.sale / totals.taken).toFixed(2)),
          retailPrice: Number((totals.retail / totals.taken).toFixed(2)),
        });
      }
    }

    return transferUnitPriceMap;
  }

  async restoreSourceStockLots(
    tx: EntityManager,
    sourceWarehouseId: number,
    lines: Array<{ bookVariantId: number; quantity: number }>,
  ): Promise<void> {
    if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
      throw new BadRequestException('sourceWarehouseId must be a positive integer');
    }

    for (const line of lines) {
      const qty = Number(line.quantity ?? 0);
      if (!Number.isInteger(qty) || qty <= 0) continue;

      const lots = await tx.query<Array<{ id: number | string }>>(
        `SELECT sl.id
         FROM stock_lot sl
         INNER JOIN stock_lot_ownership slo
           ON slo.stock_lot_id = sl.id
          AND slo."isActive" = true
          AND slo.owner_type = 'warehouse'
          AND slo.owner_id = $2
         WHERE sl."isActive" = true
           AND sl.book_variant_id = $1
         ORDER BY sl.received_at DESC, sl.id DESC
         LIMIT 1`,
        [line.bookVariantId, sourceWarehouseId],
      );

      const lotId = Number(lots[0]?.id ?? 0);
      if (!Number.isInteger(lotId) || lotId <= 0) {
        throw new BadRequestException(
          `Stock lot not found for reverse (variant=${line.bookVariantId}, warehouse=${sourceWarehouseId})`,
        );
      }

      await tx.query(
        `UPDATE stock_lot
         SET quantity = COALESCE(quantity, 0) + $1,
             "updatedAt" = NOW()
         WHERE id = $2`,
        [qty, lotId],
      );
    }
  }
}
