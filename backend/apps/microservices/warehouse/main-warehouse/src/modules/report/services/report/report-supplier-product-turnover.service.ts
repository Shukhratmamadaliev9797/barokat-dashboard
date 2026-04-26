import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { SupplierProductTurnoverQueryDto } from '../../dto/supplier-product-turnover-query.dto';
import { SupplierProductTurnoverResponseDto } from '../../dto/supplier-product-turnover-response.dto';
import {
  fixed2,
  fixed3,
  formatYmd,
  ProductTurnoverCountRow,
  ProductTurnoverTotalsRow,
  resolveTurnoverDateRange,
} from './report.shared';

type SupplierProductTurnoverDataRow = {
  stockLotId: string | number;
  bookVariantId: string | number;
  product: string | null;
  code: string | null;
  batch: string | null;
  supplierName: string | null;
  incomingPrice: string | number;
  openingQty: string | number;
  openingSum: string | number;
  inQty: string | number;
  inSum: string | number;
  outQty: string | number;
  outSum: string | number;
  closingQty: string | number;
  closingSum: string | number;
};

@Injectable()
export class ReportSupplierProductTurnoverService {
  constructor(private readonly dataSource: DataSource) {}

  async getSupplierProductTurnover(
    query: SupplierProductTurnoverQueryDto,
  ): Promise<SupplierProductTurnoverResponseDto> {
    const parsedWarehouseId = Number(query.warehouseId);
    const warehouseId =
      Number.isFinite(parsedWarehouseId) && parsedWarehouseId > 0
        ? Math.trunc(parsedWarehouseId)
        : 1;
    const [resolvedFrom, resolvedTo] = resolveTurnoverDateRange(
      query.dateFrom,
      query.dateTo,
    );
    const dateFrom = formatYmd(resolvedFrom);
    const dateTo = formatYmd(resolvedTo);
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.min(500, Math.max(1, Number(query.limit ?? 200)));
    const offset = (page - 1) * limit;

    const params: Array<string | number | Date> = [
      warehouseId,
      resolvedFrom,
      resolvedTo,
    ];
    const filters: string[] = [
      'sm."isActive" = true',
      'sm.stock_lot_id IS NOT NULL',
      'sm.warehouse_id = $1',
      'sm.moved_at <= $3',
      'sl."isActive" = true',
      'bv."isActive" = true',
    ];

    const supplierId = Number(query.supplierId ?? 0);
    if (Number.isInteger(supplierId) && supplierId > 0) {
      params.push(supplierId);
      filters.push(`sl.supplier_id = $${params.length}`);
    }

    const bookVariantId = Number(query.bookVariantId ?? 0);
    if (Number.isInteger(bookVariantId) && bookVariantId > 0) {
      params.push(bookVariantId);
      filters.push(`sm.book_variant_id = $${params.length}`);
    }

    const supplierQuery = String(query.supplierQuery ?? '').trim();
    if (supplierQuery) {
      params.push(`%${supplierQuery}%`);
      const idx = params.length;
      filters.push(
        `(COALESCE(s.name, '') ILIKE $${idx} OR COALESCE(s.telephone, '') ILIKE $${idx} OR COALESCE(s.telephone_2, '') ILIKE $${idx})`,
      );
    }

    const productQuery = String(query.productQuery ?? '').trim();
    if (productQuery) {
      params.push(`%${productQuery}%`);
      const idx = params.length;
      filters.push(
        `(
          COALESCE(NULLIF(b.product_name, ''), NULLIF(b.title, ''), '') ILIKE $${idx}
          OR COALESCE(NULLIF(TRIM(bv.code::text), ''), '') ILIKE $${idx}
        )`,
      );
    }

    const whereSql = filters.join(' AND ');
    const baseCte = `
      WITH movement_base AS (
        SELECT
          sm.stock_lot_id AS stock_lot_id,
          sm.book_variant_id AS book_variant_id,
          COALESCE(
            NULLIF(TRIM(sm.lot_number), ''),
            NULLIF(TRIM(sl.lot_number), ''),
            CONCAT('LOT#', sm.stock_lot_id::text)
          ) AS lot_number,
          COALESCE(
            NULLIF(b.product_name, ''),
            NULLIF(b.title, ''),
            NULLIF(TRIM(bv.code::text), ''),
            CONCAT('Variant #', bv.id::text)
          ) AS product_title,
          NULLIF(TRIM(bv.code::text), '') AS product_code,
          COALESCE(NULLIF(sl.cost_price, 0), NULLIF(sm.unit_cost, 0), 0)::numeric(14, 2) AS incoming_price_uzs,
          COALESCE(s.name, '') AS supplier_name,
          COALESCE(sm.quantity, 0)::numeric AS quantity,
          sm.direction AS direction,
          sm.moved_at AS moved_at
        FROM stock_movement sm
        INNER JOIN stock_lot sl
          ON sl.id = sm.stock_lot_id
        INNER JOIN book_variant bv
          ON bv.id = sm.book_variant_id
        LEFT JOIN book b
          ON b.id = bv.book_id
         AND b."isActive" = true
        LEFT JOIN supplier s
          ON s.id = sl.supplier_id
         AND s."isActive" = true
        WHERE ${whereSql}
      ),
      lot_agg AS (
        SELECT
          mb.stock_lot_id AS "stockLotId",
          mb.book_variant_id AS "bookVariantId",
          MAX(mb.product_title) AS product,
          MAX(mb.product_code) AS code,
          MAX(mb.lot_number) AS batch,
          NULLIF(MAX(mb.supplier_name), '') AS "supplierName",
          MAX(mb.incoming_price_uzs)::numeric(14, 2) AS "incomingPrice",
          COALESCE(
            SUM(
              CASE
                WHEN mb.moved_at < $2
                  THEN CASE WHEN mb.direction = 'IN' THEN mb.quantity ELSE -mb.quantity END
                ELSE 0
              END
            ),
            0
          )::numeric(18, 3) AS "openingQty",
          COALESCE(
            SUM(
              CASE
                WHEN mb.moved_at >= $2 AND mb.moved_at <= $3 AND mb.direction = 'IN'
                  THEN mb.quantity
                ELSE 0
              END
            ),
            0
          )::numeric(18, 3) AS "inQty",
          COALESCE(
            SUM(
              CASE
                WHEN mb.moved_at >= $2 AND mb.moved_at <= $3 AND mb.direction = 'OUT'
                  THEN mb.quantity
                ELSE 0
              END
            ),
            0
          )::numeric(18, 3) AS "outQty"
        FROM movement_base mb
        GROUP BY mb.stock_lot_id, mb.book_variant_id
      ),
      rows_base AS (
        SELECT
          la."stockLotId",
          la."bookVariantId",
          la.product,
          la.code,
          la.batch,
          la."supplierName",
          la."incomingPrice",
          la."openingQty",
          ROUND((la."openingQty" * la."incomingPrice")::numeric, 2) AS "openingSum",
          la."inQty",
          ROUND((la."inQty" * la."incomingPrice")::numeric, 2) AS "inSum",
          la."outQty",
          ROUND((la."outQty" * la."incomingPrice")::numeric, 2) AS "outSum",
          (la."openingQty" + la."inQty" - la."outQty")::numeric(18, 3) AS "closingQty",
          ROUND(((la."openingQty" + la."inQty" - la."outQty") * la."incomingPrice")::numeric, 2) AS "closingSum"
        FROM lot_agg la
      )
    `;
    const nonZeroFilter = `
      (
        ABS(rb."openingQty") > 0
        OR ABS(rb."inQty") > 0
        OR ABS(rb."outQty") > 0
        OR ABS(rb."closingQty") > 0
      )
    `;

    const [countRow] = await this.dataSource.query<ProductTurnoverCountRow[]>(
      `${baseCte}
      SELECT COUNT(*)::integer AS total
      FROM rows_base rb
      WHERE ${nonZeroFilter}`,
      params,
    );

    const [totalsRow] = await this.dataSource.query<ProductTurnoverTotalsRow[]>(
      `${baseCte}
      SELECT
        COALESCE(SUM(rb."openingQty"), 0) AS "openingQty",
        COALESCE(SUM(rb."openingSum"), 0) AS "openingSum",
        COALESCE(SUM(rb."inQty"), 0) AS "inQty",
        COALESCE(SUM(rb."inSum"), 0) AS "inSum",
        COALESCE(SUM(rb."outQty"), 0) AS "outQty",
        COALESCE(SUM(rb."outSum"), 0) AS "outSum",
        COALESCE(SUM(rb."closingQty"), 0) AS "closingQty",
        COALESCE(SUM(rb."closingSum"), 0) AS "closingSum"
      FROM rows_base rb
      WHERE ${nonZeroFilter}`,
      params,
    );

    const listParams = [...params, limit, offset];
    const limitIdx = listParams.length - 1;
    const offsetIdx = listParams.length;
    const rows = await this.dataSource.query<SupplierProductTurnoverDataRow[]>(
      `${baseCte}
      SELECT
        rb."stockLotId",
        rb."bookVariantId",
        rb.product,
        rb.code,
        rb.batch,
        rb."supplierName",
        rb."incomingPrice",
        rb."openingQty",
        rb."openingSum",
        rb."inQty",
        rb."inSum",
        rb."outQty",
        rb."outSum",
        rb."closingQty",
        rb."closingSum"
      FROM rows_base rb
      WHERE ${nonZeroFilter}
      ORDER BY rb.product ASC, rb.batch ASC NULLS LAST, rb."stockLotId" ASC
      LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
      listParams,
    );

    return {
      report: 'supplier-product-turnover',
      implemented: true,
      warehouseId: warehouseId > 0 ? warehouseId : null,
      dateFrom,
      dateTo,
      page,
      limit,
      total: Number(countRow?.total ?? 0),
      totals: {
        openingQty: fixed3(Number(totalsRow?.openingQty ?? 0)),
        openingSum: fixed2(Number(totalsRow?.openingSum ?? 0)),
        inQty: fixed3(Number(totalsRow?.inQty ?? 0)),
        inSum: fixed2(Number(totalsRow?.inSum ?? 0)),
        outQty: fixed3(Number(totalsRow?.outQty ?? 0)),
        outSum: fixed2(Number(totalsRow?.outSum ?? 0)),
        closingQty: fixed3(Number(totalsRow?.closingQty ?? 0)),
        closingSum: fixed2(Number(totalsRow?.closingSum ?? 0)),
      },
      rows: rows.map((row) => ({
        stockLotId: Number(row.stockLotId),
        bookVariantId: Number(row.bookVariantId),
        product:
          String(row.product ?? '').trim() ||
          `Variant #${Number(row.bookVariantId ?? 0)}`,
        code: row.code ? String(row.code).trim() : null,
        batch: row.batch ? String(row.batch).trim() : null,
        supplierName: row.supplierName ? String(row.supplierName).trim() : null,
        incomingPrice: fixed2(Number(row.incomingPrice ?? 0)),
        openingQty: fixed3(Number(row.openingQty ?? 0)),
        openingSum: fixed2(Number(row.openingSum ?? 0)),
        inQty: fixed3(Number(row.inQty ?? 0)),
        inSum: fixed2(Number(row.inSum ?? 0)),
        outQty: fixed3(Number(row.outQty ?? 0)),
        outSum: fixed2(Number(row.outSum ?? 0)),
        closingQty: fixed3(Number(row.closingQty ?? 0)),
        closingSum: fixed2(Number(row.closingSum ?? 0)),
      })),
    };
  }
}
