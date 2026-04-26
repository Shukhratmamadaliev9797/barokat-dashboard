import { Injectable } from '@nestjs/common';
import { getCurrentExchangeRate } from '@common/utils';
import { DataSource } from 'typeorm';
import {
  InventoryBalanceCurrency,
  InventoryBalanceOwnerType,
  InventoryBalancePriceType,
  InventoryBalanceQueryDto,
} from '../../dto/inventory-balance-query.dto';
import { InventoryBalanceResponseDto } from '../../dto/inventory-balance-response.dto';
import {
  fixed2,
  fixed3,
  fixed4,
  formatYmd,
  ProductTurnoverCountRow,
  resolveTurnoverDateRange,
} from './report.shared';

type InventoryBalanceDataRow = {
  bookVariantId: string | number;
  title: string | null;
  code: string | null;
  quantity: string | number;
  unitPrice: string | number;
  amount: string | number;
};

type InventoryBalanceTotalsRow = {
  quantity: string | number;
  amount: string | number;
};

@Injectable()
export class ReportInventoryBalanceService {
  constructor(private readonly dataSource: DataSource) {}

  async getInventoryBalance(
    query: InventoryBalanceQueryDto,
  ): Promise<InventoryBalanceResponseDto> {
    const parsedWarehouseId = Number(query.warehouseId);
    const ownerId =
      Number.isFinite(parsedWarehouseId) && parsedWarehouseId > 0
        ? Math.trunc(parsedWarehouseId)
        : 1;
    const ownerType: InventoryBalanceOwnerType =
      query.ownerType === 'branch' ? 'branch' : 'warehouse';
    const [resolvedFrom, resolvedTo] = resolveTurnoverDateRange(
      query.dateFrom,
      query.dateTo,
    );
    const dateFrom = formatYmd(resolvedFrom);
    const dateTo = formatYmd(resolvedTo);
    const asOfDate = dateTo;
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.min(500, Math.max(1, Number(query.limit ?? 200)));
    const offset = (page - 1) * limit;
    const priceType: InventoryBalancePriceType = query.priceType ?? 'incoming';
    const currency: InventoryBalanceCurrency = query.currency ?? 'UZS';

    const exchangeRate =
      currency === 'USD'
        ? (await getCurrentExchangeRate(this.dataSource.manager, 'USD', 'UZS'))
            .rate
        : 1;
    const normalizedRate =
      Number.isFinite(exchangeRate) && exchangeRate > 0 ? exchangeRate : 1;

    const params: Array<string | number | Date> =
      ownerType === 'branch'
        ? [ownerId, priceType, normalizedRate]
        : [ownerId, resolvedTo, priceType, normalizedRate];
    const filters: string[] = ['pb.quantity > 0'];

    const productQuery = String(query.productQuery ?? '').trim();
    if (productQuery) {
      params.push(`%${productQuery}%`);
      const idx = params.length;
      filters.push(
        `(pb.title ILIKE $${idx} OR COALESCE(pb.code, '') ILIKE $${idx})`,
      );
    }

    const whereSql = filters.join(' AND ');
    const baseCte =
      ownerType === 'branch'
        ? `
      WITH product_base AS (
        SELECT
          bv.id AS book_variant_id,
          COALESCE(
            NULLIF(b.product_name, ''),
            NULLIF(b.title, ''),
            NULLIF(TRIM(bv.code::text), ''),
            CONCAT('Variant #', bv.id::text)
          ) AS title,
          NULLIF(TRIM(bv.code::text), '') AS code,
          COALESCE(
            SUM(GREATEST(COALESCE(bi.on_hand_quantity, 0), 0)),
            0
          )::numeric(18, 3) AS quantity,
          COALESCE(
            SUM(
              GREATEST(COALESCE(bi.on_hand_quantity, 0), 0)::numeric
              * (
                CASE
                  WHEN $2 = 'incoming' THEN COALESCE(bi.warehouse_purchase_price, 0)
                  WHEN $2 = 'wholesale' THEN COALESCE(bi.selling_price, bi.sale_price, bi.warehouse_purchase_price, 0)
                  WHEN $2 = 'retail' THEN COALESCE(bi.retail_price, bi.selling_price, bi.sale_price, bi.warehouse_purchase_price, 0)
                  ELSE COALESCE(bi.sale_price, bi.selling_price, bi.warehouse_purchase_price, 0)
                END
              )::numeric
            ),
            0
          )::numeric(18, 2) AS amount_uzs
        FROM branch_inventory bi
        INNER JOIN book_variant bv
          ON bv.id = bi.book_variant_id
         AND bv."isActive" = true
        LEFT JOIN book b
          ON b.id = bv.book_id
         AND b."isActive" = true
        WHERE bi."isActive" = true
          AND bi.branch_id = $1
          AND COALESCE(bi.on_hand_quantity, 0) > 0
        GROUP BY bv.id, b.product_name, b.title, bv.code
      ),
      rows_base AS (
        SELECT
          pb.book_variant_id AS "bookVariantId",
          pb.title AS title,
          pb.code AS code,
          ROUND(pb.quantity::numeric, 3) AS quantity,
          ROUND(
            (
              CASE
                WHEN pb.quantity > 0
                  THEN (pb.amount_uzs / pb.quantity)
                ELSE 0
              END
            )::numeric / NULLIF($3::numeric, 0),
            2
          ) AS "unitPrice",
          ROUND((pb.amount_uzs / NULLIF($3::numeric, 0))::numeric, 2) AS amount
        FROM product_base pb
      )
    `
        : `
      WITH lot_movements AS (
        SELECT
          sm.book_variant_id AS book_variant_id,
          sm.stock_lot_id AS stock_lot_id,
          COALESCE(
            SUM(
              CASE
                WHEN sm.direction = 'IN' THEN sm.quantity
                ELSE -sm.quantity
              END
            ),
            0
          )::numeric(18, 3) AS lot_qty
        FROM stock_movement sm
        WHERE sm."isActive" = true
          AND sm.warehouse_id = $1
          AND sm.moved_at <= $2
          AND sm.stock_lot_id IS NOT NULL
        GROUP BY sm.book_variant_id, sm.stock_lot_id
      ),
      lot_values AS (
        SELECT
          lm.book_variant_id,
          lm.stock_lot_id,
          lm.lot_qty,
          (
            CASE
              WHEN $3 = 'incoming' THEN COALESCE(sl.supplier_price, sl.cost_price, 0)
              WHEN $3 = 'wholesale' THEN COALESCE(sl.wholesale_price, 0)
              WHEN $3 = 'retail' THEN COALESCE(sl.retail_price, 0)
              ELSE COALESCE(sl.sale_price, 0)
            END
          )::numeric(14, 2) AS unit_price_uzs
        FROM lot_movements lm
        INNER JOIN stock_lot sl
          ON sl.id = lm.stock_lot_id
         AND sl."isActive" = true
        WHERE lm.lot_qty > 0
      ),
      product_base AS (
        SELECT
          bv.id AS book_variant_id,
          COALESCE(
            NULLIF(b.product_name, ''),
            NULLIF(b.title, ''),
            NULLIF(TRIM(bv.code::text), ''),
            CONCAT('Variant #', bv.id::text)
          ) AS title,
          NULLIF(TRIM(bv.code::text), '') AS code,
          COALESCE(SUM(lv.lot_qty), 0)::numeric(18, 3) AS quantity,
          COALESCE(SUM((lv.lot_qty * lv.unit_price_uzs)), 0)::numeric(18, 2) AS amount_uzs
        FROM lot_values lv
        INNER JOIN book_variant bv
          ON bv.id = lv.book_variant_id
         AND bv."isActive" = true
        LEFT JOIN book b
          ON b.id = bv.book_id
         AND b."isActive" = true
        GROUP BY bv.id, b.product_name, b.title, bv.code
      ),
      rows_base AS (
        SELECT
          pb.book_variant_id AS "bookVariantId",
          pb.title AS title,
          pb.code AS code,
          ROUND(pb.quantity::numeric, 3) AS quantity,
          ROUND(
            (
              CASE
                WHEN pb.quantity > 0
                  THEN (pb.amount_uzs / pb.quantity)
                ELSE 0
              END
            )::numeric / NULLIF($4::numeric, 0),
            2
          ) AS "unitPrice",
          ROUND((pb.amount_uzs / NULLIF($4::numeric, 0))::numeric, 2) AS amount
        FROM product_base pb
      )
    `;

    const [countRow] = await this.dataSource.query<ProductTurnoverCountRow[]>(
      `${baseCte}
      SELECT COUNT(*)::integer AS total
      FROM rows_base pb
      WHERE ${whereSql}`,
      params,
    );

    const [totalsRow] = await this.dataSource.query<InventoryBalanceTotalsRow[]>(
      `${baseCte}
      SELECT
        COALESCE(SUM(pb.quantity), 0) AS quantity,
        COALESCE(SUM(pb.amount), 0) AS amount
      FROM rows_base pb
      WHERE ${whereSql}`,
      params,
    );

    const listParams = [...params, limit, offset];
    const limitIdx = listParams.length - 1;
    const offsetIdx = listParams.length;
    const rows = await this.dataSource.query<InventoryBalanceDataRow[]>(
      `${baseCte}
      SELECT
        pb."bookVariantId",
        pb.title,
        pb.code,
        pb.quantity,
        pb."unitPrice",
        pb.amount
      FROM rows_base pb
      WHERE ${whereSql}
      ORDER BY pb.title ASC, pb."bookVariantId" ASC
      LIMIT $${limitIdx}
      OFFSET $${offsetIdx}`,
      listParams,
    );

    return {
      report: 'inventory-balance',
      implemented: true,
      warehouseId: ownerId > 0 ? ownerId : null,
      ownerType,
      dateFrom,
      dateTo,
      asOfDate,
      priceType,
      currency,
      exchangeRate: fixed4(normalizedRate),
      page,
      limit,
      total: Number(countRow?.total ?? 0),
      totals: {
        quantity: fixed3(Number(totalsRow?.quantity ?? 0)),
        amount: fixed2(Number(totalsRow?.amount ?? 0)),
      },
      rows: rows.map((row) => ({
        bookVariantId: Number(row.bookVariantId ?? 0),
        title:
          String(row.title ?? '').trim() ||
          `Variant #${Number(row.bookVariantId ?? 0)}`,
        code: row.code ? String(row.code).trim() : null,
        quantity: fixed3(Number(row.quantity ?? 0)),
        unitPrice: fixed2(Number(row.unitPrice ?? 0)),
        amount: fixed2(Number(row.amount ?? 0)),
      })),
    };
  }
}
