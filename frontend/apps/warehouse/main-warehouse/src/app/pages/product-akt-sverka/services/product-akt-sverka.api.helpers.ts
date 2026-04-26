import type { ProductKind } from './product-akt-sverka.api.types';

export function toNumber(value: unknown): number {
  const normalized = Number(value);
  return Number.isFinite(normalized) ? normalized : 0;
}

export function normalizeItemType(value: unknown): ProductKind {
  return String(value ?? 'book') === 'product' ? 'product' : 'book';
}

export function extractPayloadRows<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const candidate = payload as Record<string, unknown>;
    const nested =
      candidate.items ?? candidate.data ?? candidate.results ?? candidate.rows;
    if (Array.isArray(nested)) return nested as T[];
  }
  return [];
}
