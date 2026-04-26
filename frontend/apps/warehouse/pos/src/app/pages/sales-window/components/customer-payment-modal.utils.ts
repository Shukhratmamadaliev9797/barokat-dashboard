type ClientOption = {
  id: number;
  name: string;
  surname: string;
  displayName: string;
  telephone: string | null;
  telephone2: string | null;
  address: string | null;
  balances: { uzs: number; usd: number; card: number };
};

type AnyRecord = Record<string, unknown>;

function toNumber(value: unknown): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function toRows(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== 'object') return [];
  const obj = payload as AnyRecord;
  if (Array.isArray(obj.data)) return obj.data as unknown[];
  if (obj.data && typeof obj.data === 'object') {
    const dataObj = obj.data as AnyRecord;
    if (Array.isArray(dataObj.items)) return dataObj.items as unknown[];
    if (Array.isArray(dataObj.results)) return dataObj.results as unknown[];
    return [dataObj];
  }
  if (Array.isArray(obj.items)) return obj.items as unknown[];
  if (Array.isArray(obj.results)) return obj.results as unknown[];
  return [obj];
}

export function clientsApiCandidates(): string[] {
  const values = [
    import.meta.env.VITE_CLIENTS_API_URL,
    import.meta.env.VITE_GATEWAY_API_URL,
    import.meta.env.VITE_CLIENTS_SUPPLIERS_API_URL,
    import.meta.env.VITE_POS_API_URL,
    'http://localhost:9000/api',
  ]
    .map((value) =>
      String(value ?? '')
        .trim()
        .replace(/\/$/, ''),
    )
    .filter(Boolean);
  return [...new Set(values)];
}

export async function readJson<T>(response: Response): Promise<T | null> {
  return response.json().catch(() => null);
}

export function toClientOptions(payload: unknown): ClientOption[] {
  return toRows(payload)
    .map((row) => {
      if (!row || typeof row !== 'object') return null;
      const item = row as AnyRecord;
      const id = Number(item.id ?? 0);
      if (!Number.isInteger(id) || id <= 0) return null;
      const name = String(item.name ?? '').trim();
      const surname = String(item.surname ?? '').trim();
      const displayName = `${name} ${surname}`.trim() || name || `#${id}`;
      const balances = (item.balances as AnyRecord | undefined) ?? {};

      return {
        id,
        name,
        surname,
        displayName,
        telephone: typeof item.telephone === 'string' ? item.telephone : null,
        telephone2: typeof item.telephone2 === 'string' ? item.telephone2 : null,
        address: typeof item.address === 'string' ? item.address : null,
        balances: {
          uzs: toNumber(balances.uzs),
          usd: toNumber(balances.usd),
          card: toNumber(balances.card),
        },
      } satisfies ClientOption;
    })
    .filter((item): item is ClientOption => Boolean(item));
}

export type { ClientOption };
