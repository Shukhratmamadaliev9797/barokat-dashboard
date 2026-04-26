import type { BookVariantSearchResponseDto } from '../dto/book-variant-search-response.dto';
import { normalizeForBookVariantSearch } from './book-variant-search-normalize.helper';
import type { BookVariantSearchRawRow } from './book-variant-search.types';

const coverLabel: Record<string, string> = {
  yumshoq: 'Yumshoq',
  qattiq: 'Qattiq',
  flexible: 'Flexible',
};

function parseImageUrls(value: string[] | string | null | undefined): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item ?? '').trim()).filter(Boolean);
  }
  if (typeof value !== 'string') return [];

  const raw = value.trim();
  if (!raw) return [];

  // Postgres text[] comes as: {"a","b"}
  if (raw.startsWith('{') && raw.endsWith('}')) {
    return raw
      .slice(1, -1)
      .split(',')
      .map((item) => item.trim().replace(/^"+|"+$/g, ''))
      .filter(Boolean);
  }

  if (raw.startsWith('[') && raw.endsWith(']')) {
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item ?? '').trim()).filter(Boolean);
      }
    } catch {
      // ignore and fallback below
    }
  }

  return [raw];
}

export function mergeAndFilterBookVariantRows(params: {
  rows: BookVariantSearchRawRow[];
  fallbackRows: BookVariantSearchRawRow[];
  rawQuery: string;
  normalizedQuery: string;
  offset: number;
  limit: number;
  useMergedPagination: boolean;
}): BookVariantSearchRawRow[] {
  const {
    rows,
    fallbackRows,
    rawQuery,
    normalizedQuery,
    offset,
    limit,
    useMergedPagination,
  } = params;

  const existingIds = new Set(rows.map((row) => Number(row.id)));
  const mergedRows =
    rawQuery && normalizedQuery
      ? [
          ...rows,
          ...fallbackRows
            .filter((row) => !existingIds.has(Number(row.id)))
            .filter((row) => {
              const normalizedTitle = normalizeForBookVariantSearch(
                row.productName ?? row.title,
              );
              const normalizedBarcode = normalizeForBookVariantSearch(row.barcode);
              const normalizedSku = normalizeForBookVariantSearch(row.code);
              return (
                normalizedTitle.includes(normalizedQuery) ||
                normalizedBarcode.includes(normalizedQuery) ||
                normalizedSku.includes(normalizedQuery)
              );
            })
            .slice(0, Math.max(offset + limit - rows.length, 0)),
        ]
      : rows;

  return useMergedPagination
    ? mergedRows.slice(offset, offset + limit)
    : mergedRows.slice(0, limit);
}

export function mapBookVariantSearchRows(
  rows: BookVariantSearchRawRow[],
): BookVariantSearchResponseDto[] {
  return rows.map((row) => {
    const variantText = buildVariantText(row);
    return {
      id: Number(row.id),
      bookId: Number(row.bookId),
      authorId: row.authorId !== null ? Number(row.authorId) : null,
      authorName: row.authorName ?? null,
      publisherId: row.publisherId !== null ? Number(row.publisherId) : null,
      publisherName: row.publisherName ?? null,
      categoryId: row.categoryId !== null ? Number(row.categoryId) : null,
      categoryName: row.categoryName ?? null,
      subCategoryId: row.subCategoryId !== null ? Number(row.subCategoryId) : null,
      subCategoryName: row.subCategoryName ?? null,
      barcode: row.barcode ?? null,
      code: row.code,
      pageCount: row.pageCount !== null ? Number(row.pageCount) : null,
      coverType: row.coverType ?? null,
      writtenLanguageName: row.writtenLanguageName ?? null,
      contentLanguageName: row.contentLanguageName ?? null,
      title: row.title,
      description: row.description ?? null,
      productName: row.productName ?? null,
      variantText,
      itemType: row.itemType,
      unit: row.unit ?? null,
      marking: row.marking ?? null,
      imageUrl: row.imageUrl ?? null,
      imageUrls: parseImageUrls(row.imageUrls),
      wholesalePrice: row.wholesalePrice !== null ? Number(row.wholesalePrice) : null,
      salePrice: row.salePrice !== null ? Number(row.salePrice) : null,
      retailPrice: row.retailPrice !== null ? Number(row.retailPrice) : null,
      incomingPrice: row.incomingPrice !== null ? Number(row.incomingPrice) : null,
      soldQuantity: row.soldQuantity !== null ? Number(row.soldQuantity) : 0,
      weeklySoldQuantity:
        row.weeklySoldQuantity !== null ? Number(row.weeklySoldQuantity) : 0,
      monthlySoldQuantity:
        row.monthlySoldQuantity !== null ? Number(row.monthlySoldQuantity) : 0,
      currentStock: Number(row.currentStock),
      incomingCount: Number(row.incomingCount ?? 0),
    };
  });
}

function buildVariantText(row: BookVariantSearchRawRow): string {
  if (row.itemType === 'product') {
    const parts = [row.unit ?? ''];
    if (row.marking) parts.push(row.marking);
    return parts.filter(Boolean).join(' · ');
  }

  const coverText = row.coverType ? (coverLabel[row.coverType] ?? row.coverType) : '';
  const parts = [coverText];
  if (row.contentLanguageName) parts.push(row.contentLanguageName);
  return parts.filter(Boolean).join(' · ');
}
