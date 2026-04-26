import { Injectable } from '@nestjs/common';
import { getCurrentExchangeRate } from '@common/utils';
import { DataSource } from 'typeorm';
import {
  ProductTurnoverCurrency,
  ProductTurnoverPriceType,
  ProductTurnoverQueryDto,
} from '../../dto/product-turnover-query.dto';
import { ProductTurnoverResponseDto } from '../../dto/product-turnover-response.dto';
import {
  buildProductTurnoverFilters,
  fixed2,
  fixed3,
  fixed4,
  formatYmd,
  ProductTurnoverCountRow,
  ProductTurnoverDataRow,
  ProductTurnoverTotalsRow,
  resolveTurnoverDateRange,
} from './report.shared';
import { buildProductTurnoverBaseCte } from './report-product-turnover-cte';

@Injectable()
export class ReportProductTurnoverService {
  constructor(private readonly dataSource: DataSource) {}

  async getProductTurnover(
    query: ProductTurnoverQueryDto,
  ): Promise<ProductTurnoverResponseDto> {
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
    const limit = Math.min(200, Math.max(1, Number(query.limit ?? 200)));
    const offset = (page - 1) * limit;
    const priceType: ProductTurnoverPriceType = query.priceType ?? 'incoming';
    const currency: ProductTurnoverCurrency = query.currency ?? 'UZS';

    const exchangeRate =
      currency === 'USD'
        ? (await getCurrentExchangeRate(this.dataSource.manager, 'USD', 'UZS'))
            .rate
        : 1;
    const normalizedRate =
      Number.isFinite(exchangeRate) && exchangeRate > 0 ? exchangeRate : 1;

    const params = buildProductTurnoverFilters({
      baseValues: [
        warehouseId,
        resolvedFrom,
        resolvedTo,
        priceType,
        normalizedRate,
      ],
      itemType: query.itemType,
      q: query.q,
    });
    const cte = buildProductTurnoverBaseCte();

    const [countRow] = await this.dataSource.query<ProductTurnoverCountRow[]>(
      `${cte}
      SELECT COUNT(*)::integer AS total
      FROM variant_base vb
      WHERE ${params.where}
        AND $5::numeric >= 0`,
      params.values,
    );

    const [totalsRow] = await this.dataSource.query<ProductTurnoverTotalsRow[]>(
      `${cte}
      SELECT
        COALESCE(SUM(vb.opening_qty), 0) AS "openingQty",
        COALESCE(SUM((vb.opening_qty * vb.unit_price_uzs) / NULLIF($5::numeric, 0)), 0) AS "openingSum",
        COALESCE(SUM(vb.period_in_qty), 0) AS "inQty",
        COALESCE(SUM((vb.period_in_qty * vb.unit_price_uzs) / NULLIF($5::numeric, 0)), 0) AS "inSum",
        COALESCE(SUM(vb.period_out_qty), 0) AS "outQty",
        COALESCE(SUM((vb.period_out_qty * vb.unit_price_uzs) / NULLIF($5::numeric, 0)), 0) AS "outSum",
        COALESCE(SUM(vb.closing_qty), 0) AS "closingQty",
        COALESCE(SUM((vb.closing_qty * vb.unit_price_uzs) / NULLIF($5::numeric, 0)), 0) AS "closingSum"
      FROM variant_base vb
      WHERE ${params.where}`,
      params.values,
    );

    const rows = await this.fetchRows({
      cte,
      where: params.where,
      values: params.values,
      limit,
      offset,
    });

    return {
      report: 'product-turnover',
      implemented: true,
      warehouseId: warehouseId > 0 ? warehouseId : null,
      dateFrom,
      dateTo,
      priceType,
      currency,
      exchangeRate: fixed4(normalizedRate),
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
        bookVariantId: Number(row.bookVariantId),
        title:
          String(row.title ?? '').trim() ||
          `Variant #${Number(row.bookVariantId)}`,
        code: row.code ? String(row.code).trim() : null,
        itemType: row.itemType === 'product' ? 'product' : 'book',
        unitPrice: fixed2(Number(row.unitPrice ?? 0)),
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

  private fetchRows(input: {
    cte: string;
    where: string;
    values: Array<string | number | Date>;
    limit: number;
    offset: number;
  }): Promise<ProductTurnoverDataRow[]> {
    const rowsParams = [...input.values, input.limit, input.offset];
    const limitIdx = rowsParams.length - 1;
    const offsetIdx = rowsParams.length;
    return this.dataSource.query<ProductTurnoverDataRow[]>(
      `${input.cte}
      SELECT
        vb.book_variant_id AS "bookVariantId",
        vb.title AS title,
        vb.code AS code,
        vb.item_type AS "itemType",
        ROUND((vb.unit_price_uzs / NULLIF($5::numeric, 0))::numeric, 2) AS "unitPrice",
        ROUND(vb.opening_qty::numeric, 3) AS "openingQty",
        ROUND(((vb.opening_qty * vb.unit_price_uzs) / NULLIF($5::numeric, 0))::numeric, 2) AS "openingSum",
        ROUND(vb.period_in_qty::numeric, 3) AS "inQty",
        ROUND(((vb.period_in_qty * vb.unit_price_uzs) / NULLIF($5::numeric, 0))::numeric, 2) AS "inSum",
        ROUND(vb.period_out_qty::numeric, 3) AS "outQty",
        ROUND(((vb.period_out_qty * vb.unit_price_uzs) / NULLIF($5::numeric, 0))::numeric, 2) AS "outSum",
        ROUND(vb.closing_qty::numeric, 3) AS "closingQty",
        ROUND(((vb.closing_qty * vb.unit_price_uzs) / NULLIF($5::numeric, 0))::numeric, 2) AS "closingSum"
      FROM variant_base vb
      WHERE ${input.where}
      ORDER BY vb.title ASC, vb.book_variant_id ASC
      LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
      rowsParams,
    );
  }
}
