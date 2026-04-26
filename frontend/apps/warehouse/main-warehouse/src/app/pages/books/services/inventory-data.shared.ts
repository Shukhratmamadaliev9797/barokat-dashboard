import { MAIN_WAREHOUSE_API_DEFAULT_URL } from './inventory-data.data';
import type { BaseItem, CategoryItem } from './inventory-data.types';

export function apiBase() {
  return (
    import.meta.env.VITE_MAIN_WAREHOUSE_API_URL ??
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    MAIN_WAREHOUSE_API_DEFAULT_URL
  ).replace(/\/$/, '');
}

function inspectionApiBase() {
  const envValue = import.meta.env.VITE_INSPECTION_API_URL;
  if (envValue) return String(envValue).replace(/\/$/, '');

  const base = apiBase();
  if (base.includes(':6004/')) {
    return base.replace(':6004', ':6012');
  }
  if (base.includes(':7000/') || base.includes(':9000/')) {
    return base;
  }
  if (base.includes('localhost') || base.includes('127.0.0.1')) {
    return 'http://localhost:9000/api';
  }
  if (base.startsWith('http://') || base.startsWith('https://')) {
    return base;
  }
  return 'http://localhost:9000/api';
}

function extractArrayPayload<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const candidate = payload as Record<string, unknown>;
    const nested =
      candidate.items ?? candidate.data ?? candidate.results ?? candidate.rows;
    if (Array.isArray(nested)) return nested as T[];
  }
  return [];
}

export async function fetchList<T>(endpoint: string): Promise<T[]> {
  const response = await fetch(`${apiBase()}${endpoint}`, {
    credentials: 'include',
  });
  if (!response.ok) return [];
  const payload = await response.json().catch(() => []);
  return extractArrayPayload<T>(payload);
}

export async function fetchInventoryBatches<T>(): Promise<T[]> {
  const bases = [apiBase(), inspectionApiBase()];
  const endpoints = ['/inventory-batches', '/stock-lots'];
  const ownerWarehouseId = 1;

  for (const base of bases) {
    for (const endpoint of endpoints) {
      const query = new URLSearchParams({
        ownerWarehouseId: String(ownerWarehouseId),
      });
      const response = await fetch(`${base}${endpoint}?${query.toString()}`, {
        credentials: 'include',
      }).catch(() => null);

      if (!response?.ok) continue;
      const payload = await response.json().catch(() => []);
      const rows = extractArrayPayload<T>(payload);
      if (rows.length > 0) return rows;
    }
  }

  return [];
}

export function toNameMap(items: BaseItem[]) {
  const map = new Map<number, string>();
  items.forEach((item) =>
    map.set(Number(item.id), String(item.name ?? '').trim()),
  );
  return map;
}

export function flattenCategories(items: CategoryItem[]): BaseItem[] {
  return items.flatMap((item) => [
    { id: item.id, name: item.name },
    ...(item.children ? flattenCategories(item.children) : []),
  ]);
}

export function parseMoney(value?: string | null) {
  if (!value) return '0';
  const numberValue = Number(value);
  if (Number.isNaN(numberValue)) return value;
  return numberValue.toLocaleString('de-DE');
}

export function toInputMoney(value?: string | null) {
  if (!value) return '';
  const numeric = Number(value);
  if (Number.isNaN(numeric)) return '';
  return numeric.toLocaleString('de-DE');
}
