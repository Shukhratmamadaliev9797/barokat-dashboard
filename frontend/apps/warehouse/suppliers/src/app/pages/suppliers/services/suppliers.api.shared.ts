import type { AnyRecord } from './suppliers.api.types';

export function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (
    payload &&
    typeof payload === 'object' &&
    Array.isArray((payload as AnyRecord).data)
  ) {
    return (payload as { data: T[] }).data;
  }
  return [];
}

export async function readJson(response: Response) {
  return response.json().catch(() => null);
}

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload))
    return null;
  const data = (payload as AnyRecord).data;
  if (data && typeof data === 'object' && !Array.isArray(data))
    return data as T;
  return payload as T;
}

export function toNumber(value: unknown): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function supplierApiBase() {
  return (
    import.meta.env.VITE_SUPPLIERS_API_URL ??
    import.meta.env.VITE_CLIENTS_SUPPLIERS_API_URL ??
    import.meta.env.VITE_CLIENTS_API_URL ??
    'http://localhost:9000/api'
  ).replace(/\/$/, '');
}
