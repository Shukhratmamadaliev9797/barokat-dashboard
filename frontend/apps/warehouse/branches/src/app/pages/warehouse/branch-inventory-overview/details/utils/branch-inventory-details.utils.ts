import {
  formatMoneyByCurrency,
  formatMoneyInputByCurrency,
  parseMoneyInputByCurrency,
} from '@frontend-nx2/ui';
import type { BranchInventoryItem } from '../types';

export { formatMoneyInputByCurrency, parseMoneyInputByCurrency };

export function gatewayApiCandidates() {
  const gatewayApiUrl = String(import.meta.env.VITE_GATEWAY_API_URL ?? '')
    .trim()
    .replace(/\/$/, '');
  const rootApiUrl = String(import.meta.env.VITE_ROOT_API_URL ?? '')
    .trim()
    .replace(/\/$/, '');

  return Array.from(
    new Set(['http://localhost:9000/api', gatewayApiUrl, rootApiUrl].filter(Boolean)),
  );
}

export function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    const rows = (payload as { rows?: unknown }).rows;
    if (Array.isArray(rows)) return rows as T[];
    const items = (payload as { items?: unknown }).items;
    if (Array.isArray(items)) return items as T[];
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }
  return [];
}

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = (payload as { data?: unknown }).data;
  if (data && typeof data === 'object' && !Array.isArray(data)) return data as T;
  return payload as T;
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(value ?? 0));
}

export function formatUzsAmount(value: number) {
  return `${formatMoneyByCurrency(Number(value ?? 0), 'UZS', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })} UZS`;
}

export function inventoryTypeLabel(type?: string | null) {
  if (type === 'transfer') return "O'tkazish";
  if (type === 'sale') return 'Sotish';
  return '-';
}

export async function resolveVariantLabel(base: string, bookVariantId: number) {
  const fallback = { productName: `Variant #${bookVariantId}`, categoryName: '-' };
  try {
    const variantResponse = await fetch(`${base}/book-variants/${bookVariantId}`, { credentials: 'include' });
    if (!variantResponse.ok) return fallback;

    const variant = toObject<{
      title?: string;
      productName?: string | null;
      bookId?: number;
    }>(await variantResponse.json().catch(() => null));

    let productName = variant?.productName?.trim() || variant?.title?.trim() || fallback.productName;
    let categoryName = '-';

    const bookId = Number(variant?.bookId);
    if (Number.isInteger(bookId) && bookId > 0) {
      const bookResponse = await fetch(`${base}/books/${bookId}`, { credentials: 'include' });
      if (bookResponse.ok) {
        const book = toObject<{ productName?: string | null; title?: string }>(
          await bookResponse.json().catch(() => null),
        );
        productName = book?.productName?.trim() || book?.title?.trim() || productName;
        const bookAny = book as { categoryName?: string | null; category?: { name?: string | null } } | null;
        categoryName =
          String(bookAny?.categoryName ?? '').trim() ||
          String(bookAny?.category?.name ?? '').trim() ||
          '-';
      }
    }

    return { productName: productName || fallback.productName, categoryName };
  } catch {
    return fallback;
  }
}

export function mapInventoryRowAfterPricePatch(
  row: BranchInventoryItem,
  nextSalePrice: number,
  nextRetailPrice: number,
) {
  return {
    ...row,
    sellingPrice: nextSalePrice,
    salePrice: nextSalePrice,
    retailPrice: nextRetailPrice,
  };
}
