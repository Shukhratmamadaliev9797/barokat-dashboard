type SupplierOption = {
  id: number;
  name: string;
  telephone?: string | null;
  balances?: { uzs?: number; usd?: number; card?: number };
};

export function suppliersApiBase() {
  return (
    import.meta.env.VITE_SUPPLIERS_API_URL ??
    import.meta.env.VITE_CLIENTS_SUPPLIERS_API_URL ??
    import.meta.env.VITE_CLIENTS_API_URL ??
    'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

export async function readJson<T>(response: Response): Promise<T | null> {
  return response.json().catch(() => null);
}

export function toSupplierOptions(payload: unknown): SupplierOption[] {
  const rows = Array.isArray(payload)
    ? payload
    : payload &&
        typeof payload === 'object' &&
        Array.isArray((payload as { data?: unknown }).data)
      ? ((payload as { data: unknown[] }).data ?? [])
      : [];

  return rows
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const row = item as Record<string, unknown>;
      const id = Number(row.id);
      const name = typeof row.name === 'string' ? row.name.trim() : '';
      if (!Number.isInteger(id) || id <= 0 || !name) return null;
      const balances = row.balances as Record<string, unknown> | undefined;
      return {
        id,
        name,
        telephone: typeof row.telephone === 'string' ? row.telephone : null,
        balances: {
          uzs: Number(balances?.uzs ?? 0),
          usd: Number(balances?.usd ?? 0),
          card: Number(balances?.card ?? 0),
        },
      } as SupplierOption;
    })
    .filter((item): item is SupplierOption => Boolean(item));
}

export type { SupplierOption };

