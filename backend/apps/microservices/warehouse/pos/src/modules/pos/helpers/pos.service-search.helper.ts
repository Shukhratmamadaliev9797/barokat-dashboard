import type { DataSource } from 'typeorm';
import type { BookVariantSearchQueryDto } from '../dto/book-variant-search-query.dto';
import type { VariantRow } from './pos.service.helper';

export function buildVariantSearchParams(
  query: BookVariantSearchQueryDto,
): {
  params: Array<string | number>;
  sql: string;
} {
  const limit = Math.min(50, Math.max(1, Number(query.limit ?? 20)));
  const q = String(query.q ?? '').trim();
  const params: Array<string | number> = [];
  const conditions: string[] = [
    'bv."isActive" = true',
    'b."isActive" = true',
    'bv.is_visible_in_warehouse = true',
    'b.is_visible_in_warehouse = true',
  ];

  if (q) {
    const normalizedCode = q.replace(/[^0-9a-zA-Z]+/g, '');
    params.push(`%${q}%`);
    const textIdx = params.length;
    params.push(`%${normalizedCode}%`);
    const codeIdx = params.length;
    conditions.push(
      `(
        b.title ILIKE $${textIdx}
        OR COALESCE(bv.code::text, '') ILIKE $${textIdx}
        OR COALESCE(bv.barcode::text, '') ILIKE $${textIdx}
        OR regexp_replace(lower(COALESCE(bv.code::text, '')), '[^a-z0-9]+', '', 'g')
          ILIKE regexp_replace(lower($${codeIdx}), '[^a-z0-9]+', '', 'g')
        OR regexp_replace(lower(COALESCE(bv.barcode::text, '')), '[^a-z0-9]+', '', 'g')
          ILIKE regexp_replace(lower($${codeIdx}), '[^a-z0-9]+', '', 'g')
      )`,
    );
  }

  if (query.itemType) {
    params.push(query.itemType);
    conditions.push(`b.item_type = $${params.length}`);
  }

  params.push(limit);
  const limitIdx = params.length;
  const sql = `
    SELECT
      bv.id,
      bv.book_id AS "bookId",
      bv.barcode,
      bv.code,
      COALESCE(NULLIF(b.product_name, ''), b.title) AS title,
      b.item_type AS "itemType",
      b.unit,
      b.marking,
      bv.cover_type AS "coverType",
      wl.name AS "writtenLanguage",
      cl.name AS "contentLanguage",
      lp.wholesale_price AS "wholesalePrice",
      lp.sale_price AS "salePrice",
      lp.retail_price AS "retailPrice",
      COALESCE(stock.total_qty, 0) AS "currentStock"
    FROM book_variant bv
    INNER JOIN book b
      ON b.id = bv.book_id
    LEFT JOIN language wl
      ON wl.id = bv.written_language_id
      AND wl."isActive" = true
    LEFT JOIN language cl
      ON cl.id = bv.content_language_id
      AND cl."isActive" = true
    LEFT JOIN LATERAL (
      SELECT COALESCE(SUM(sl.quantity), 0) AS total_qty
      FROM stock_lot sl
      WHERE sl.book_variant_id = bv.id
        AND sl."isActive" = true
    ) stock ON true
    LEFT JOIN LATERAL (
      SELECT
        sl.wholesale_price,
        sl.sale_price,
        sl.retail_price
      FROM stock_lot sl
      WHERE sl.book_variant_id = bv.id
        AND sl."isActive" = true
      ORDER BY sl.received_at DESC, sl.id DESC
      LIMIT 1
    ) lp ON true
    WHERE ${conditions.join(' AND ')}
    ORDER BY bv."createdAt" DESC
    LIMIT $${limitIdx}
  `;

  return { params, sql };
}

export async function searchVariantRows(params: {
  dataSource: DataSource;
  query: BookVariantSearchQueryDto;
}): Promise<VariantRow[]> {
  const { dataSource, query } = params;
  const search = buildVariantSearchParams(query);
  return dataSource.manager.query<VariantRow[]>(search.sql, search.params);
}
