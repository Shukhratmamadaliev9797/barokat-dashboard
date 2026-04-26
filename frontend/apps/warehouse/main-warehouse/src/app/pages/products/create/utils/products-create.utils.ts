import type { Option } from '../types/products-create.types';
import {
  PRODUCT_BARCODE_FALLBACK,
  PRODUCT_BARCODE_NUMBER_LENGTH,
  PRODUCT_BARCODE_PREFIX,
} from '../constants/products-create.constants';

export function generateAutoBarcode(totalCount: number) {
  const nextNumber = totalCount + 1;
  return `${PRODUCT_BARCODE_PREFIX}${String(nextNumber).padStart(PRODUCT_BARCODE_NUMBER_LENGTH, '0')}`;
}

export function parseResponseList(payload: unknown): Record<string, unknown>[] {
  if (Array.isArray(payload)) return payload as Record<string, unknown>[];
  if (
    payload &&
    typeof payload === 'object' &&
    Array.isArray((payload as { data?: unknown }).data)
  ) {
    return (payload as { data: Record<string, unknown>[] }).data;
  }
  return [];
}

export async function fetchOptions(
  apiBase: string,
  endpoint: string,
  signal: AbortSignal,
): Promise<Option[]> {
  const response = await fetch(`${apiBase}${endpoint}`, {
    credentials: 'include',
    signal,
  });
  if (!response.ok) return [];

  const payload = await response.json().catch(() => []);
  const source = parseResponseList(payload);

  return source
    .map((item) => ({
      id: String(item.id ?? ''),
      name: String(item.name ?? '').trim(),
    }))
    .filter((item) => item.id && item.name);
}

export async function generateNoBarcode(apiBase: string): Promise<string> {
  const response = await fetch(`${apiBase}/book-variants`, {
    credentials: 'include',
  });
  if (!response.ok) return PRODUCT_BARCODE_FALLBACK;

  const payload = await response.json().catch(() => []);
  return generateAutoBarcode(parseResponseList(payload).length);
}
