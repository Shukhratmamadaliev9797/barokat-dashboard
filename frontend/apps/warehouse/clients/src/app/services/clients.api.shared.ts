type AnyRecord = Record<string, unknown>;

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload))
    return null;
  const data = (payload as AnyRecord).data;
  if (data && typeof data === 'object' && !Array.isArray(data))
    return data as T;
  return payload as T;
}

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

export function extractRows<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (!payload || typeof payload !== 'object') return [];

  const obj = payload as AnyRecord;
  if (Array.isArray(obj.data)) return obj.data as T[];
  if (obj.data && typeof obj.data === 'object') {
    const dataObj = obj.data as AnyRecord;
    if (Array.isArray(dataObj.items)) return dataObj.items as T[];
    if (Array.isArray(dataObj.results)) return dataObj.results as T[];
  }
  if (Array.isArray(obj.items)) return obj.items as T[];
  if (Array.isArray(obj.results)) return obj.results as T[];
  return [];
}

export async function readJson(response: Response) {
  return response.json().catch(() => null);
}

export type AnyClientRecord = Record<string, unknown>;

export function clientsApiBase() {
  return (
    import.meta.env.VITE_CLIENTS_API_URL ??
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_CLIENTS_SUPPLIERS_API_URL ??
    'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

export function clientApiCandidates(primary: string): string[] {
  const values = [
    primary,
    import.meta.env.VITE_GATEWAY_API_URL,
    import.meta.env.VITE_CLIENTS_API_URL,
    import.meta.env.VITE_CLIENTS_SUPPLIERS_API_URL,
    'http://localhost:9000/api',
    'http://localhost:9000/api',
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

export function workersApiBase() {
  return (
    import.meta.env.VITE_WORKERS_API_URL ??
    import.meta.env.VITE_GATEWAY_API_URL ??
    'http://localhost:9000/api'
  ).replace(/\/$/, '');
}
