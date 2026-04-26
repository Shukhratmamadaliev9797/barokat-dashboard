import { BadRequestException } from '@nestjs/common';
import { EntityManager } from 'typeorm';

export async function consumeReplenishmentSourceStockLots(
  tx: EntityManager,
  sourceWarehouseId: number,
  requestMeta: {
    requestId: number;
    requestNumber: string;
    branchId: number;
    movedAt: Date;
    actorUserId: string;
  },
  lines: Array<{ lineId: number; bookVariantId: number; quantity: number }>,
): Promise<
  Map<
    number,
    {
      costPrice: number;
      supplierPrice: number;
      wholesalePrice: number;
      salePrice: number;
      retailPrice: number;
    }
  >
> {
  const transferUnitPriceMap = new Map<
    number,
    {
      costPrice: number;
      supplierPrice: number;
      wholesalePrice: number;
      salePrice: number;
      retailPrice: number;
    }
  >();
  if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
    throw new BadRequestException(
      'sourceWarehouseId must be a positive integer',
    );
  }

  for (const line of lines) {
    let remaining = Number(line.quantity);
    const lots = await tx.query<
      Array<{
        id: number | string;
        quantity: number | string;
        costPrice: number | string;
        supplierPrice: number | string;
        wholesalePrice: number | string;
        salePrice: number | string;
        retailPrice: number | string;
        lotNumber: string | null;
      }>
    >(
      `SELECT id, quantity,
              COALESCE(cost_price, 0) AS "costPrice",
              COALESCE(supplier_price, cost_price, 0) AS "supplierPrice",
              COALESCE(wholesale_price, 0) AS "wholesalePrice",
              COALESCE(sale_price, 0) AS "salePrice",
              COALESCE(retail_price, 0) AS "retailPrice",
              lot_number AS "lotNumber"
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

    let totalCost = 0;
    let totalSupplierCost = 0;
    let totalWholesalePrice = 0;
    let totalSalePrice = 0;
    let totalRetailPrice = 0;
    let totalTaken = 0;
    for (const lot of lots) {
      if (remaining <= 0) break;
      const lotQty = Number(lot.quantity ?? 0);
      if (!Number.isFinite(lotQty) || lotQty <= 0) continue;

      const takeQty = Math.min(lotQty, remaining);
      totalCost += takeQty * Number(lot.costPrice ?? 0);
      totalSupplierCost +=
        takeQty * Number(lot.supplierPrice ?? lot.costPrice ?? 0);
      totalWholesalePrice += takeQty * Number(lot.wholesalePrice ?? 0);
      totalSalePrice += takeQty * Number(lot.salePrice ?? 0);
      totalRetailPrice += takeQty * Number(lot.retailPrice ?? 0);
      totalTaken += takeQty;
      const nextQty = lotQty - takeQty;
      await tx.query(
        `UPDATE stock_lot
         SET quantity = $1,
             "updatedAt" = NOW()
         WHERE id = $2`,
        [nextQty, Number(lot.id)],
      );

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
          ($1, $2, 'OUT', 'branch_replenishment', $3, $4,
           $5, $6, $7, $8, 'UZS', 1, $9,
           'branch', $10, $11, $12,
           true, NOW(), NOW(), $13)
        `,
        [
          sourceWarehouseId,
          line.bookVariantId,
          requestMeta.requestId,
          line.lineId,
          lotId > 0 ? lotId : null,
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
      remaining -= takeQty;
    }

    if (remaining > 0) {
      const requested = Number(line.quantity);
      const available = Math.max(0, requested - remaining);
      throw new BadRequestException(
        `Insufficient source stock for variant ${line.bookVariantId} while fulfilling ${requestMeta.requestNumber} ` +
          `(sourceWarehouseId=${sourceWarehouseId}, requested=${requested}, available=${available}, shortfall=${remaining})`,
      );
    }

    if (totalTaken > 0) {
      transferUnitPriceMap.set(line.bookVariantId, {
        costPrice: Number((totalCost / totalTaken).toFixed(2)),
        supplierPrice: Number((totalSupplierCost / totalTaken).toFixed(2)),
        wholesalePrice: Number((totalWholesalePrice / totalTaken).toFixed(2)),
        salePrice: Number((totalSalePrice / totalTaken).toFixed(2)),
        retailPrice: Number((totalRetailPrice / totalTaken).toFixed(2)),
      });
    }
  }
  return transferUnitPriceMap;
}
