import type { BranchInventoryOverviewRow } from '../types';

export function gatewayApiCandidates() {
  return Array.from(
    new Set(
      [
        import.meta.env.VITE_GATEWAY_API_URL,
        import.meta.env.VITE_ROOT_API_URL,
        'http://localhost:9000/api',
      ]
        .map((value) => String(value ?? '').trim().replace(/\/$/, ''))
        .filter(Boolean),
    ),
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

export function normalizeBranch(
  payload: Record<string, unknown>,
): BranchInventoryOverviewRow | null {
  const id = Number(payload.id ?? 0);
  const name = String(payload.name ?? '').trim();
  if (!id || !name) return null;

  return {
    id,
    name,
    phoneNumber: payload.phoneNumber
      ? String(payload.phoneNumber)
      : payload.phone
        ? String(payload.phone)
        : null,
    addressLine1: payload.addressLine1 ? String(payload.addressLine1) : null,
    city: payload.city ? String(payload.city) : null,
    region: payload.region ? String(payload.region) : null,
    status:
      String(payload.status ?? '').toLowerCase() === 'inactive'
        ? 'inactive'
        : 'active',
    inventoryCount: Number(payload.inventoryCount ?? 0),
    totalOnHandQuantity: Number(payload.totalOnHandQuantity ?? 0),
  };
}

export function formatAddress(row: BranchInventoryOverviewRow) {
  return [row.addressLine1, row.city, row.region]
    .map((value) => String(value ?? '').trim())
    .filter(Boolean)
    .join(', ');
}
