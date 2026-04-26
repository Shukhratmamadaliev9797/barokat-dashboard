import { round2, toInt } from '../sale-document-posting-support.helper';
import type {
  LatestPriceRow,
} from './sale-document-archive.constants';

export async function getLatestVariantPrices(
  qr: { query: (q: string, p?: unknown[]) => Promise<unknown> },
  ids: number[],
): Promise<LatestPriceRow[]> {
  if (ids.length === 0) return [];
  const placeholders = ids.map((_, index) => `$${index + 1}`).join(', ');
  return (await qr.query(
    `SELECT
       x.book_variant_id AS "bookVariantId",
       x.wholesale_price AS "wholesalePrice",
       x.sale_price AS "salePrice",
       x.retail_price AS "retailPrice"
     FROM (
       SELECT
         sl.book_variant_id,
         sl.wholesale_price,
         sl.sale_price,
         sl.retail_price,
         ROW_NUMBER() OVER (
           PARTITION BY sl.book_variant_id
           ORDER BY sl.received_at DESC, sl.id DESC
         ) AS rn
       FROM stock_lot sl
       WHERE sl.book_variant_id IN (${placeholders})
         AND sl."isActive" = true
     ) x
     WHERE x.rn = 1`,
    ids,
  )) as LatestPriceRow[];
}

export function pickTierPrice(source: LatestPriceRow, tier: string): number {
  if (tier === 'wholesale') return round2(Number(source.wholesalePrice ?? 0));
  if (tier === 'sale') return round2(Number(source.salePrice ?? 0));
  return round2(Number(source.retailPrice ?? 0));
}

export function normalizeVariantIds(lines: Array<{ bookVariantId: number | string }>): number[] {
  return [...new Set(lines.map((line) => toInt(line.bookVariantId)))].filter((id) => id > 0);
}
