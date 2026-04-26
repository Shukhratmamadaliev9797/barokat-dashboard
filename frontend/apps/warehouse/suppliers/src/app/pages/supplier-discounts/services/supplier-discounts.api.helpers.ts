import { supplierApiBase } from '../../suppliers/services/suppliers.api';

export function apiBase() {
  return supplierApiBase().replace(/\/$/, '');
}

export function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

export async function parseErrorMessage(
  response: Response,
  fallbackMessage: string,
): Promise<string> {
  const payload = (await response.json().catch(() => null)) as
    | { message?: string | string[] }
    | null;
  const message = Array.isArray(payload?.message)
    ? payload.message.join(', ')
    : payload?.message;
  return String(message ?? '').trim() || fallbackMessage;
}

export function parseList<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const candidate = payload as {
      data?: unknown;
      items?: unknown;
      rows?: unknown;
      results?: unknown;
    };
    if (Array.isArray(candidate.data)) return candidate.data as T[];
    if (
      candidate.data &&
      typeof candidate.data === 'object' &&
      Array.isArray((candidate.data as { data?: unknown[] }).data)
    ) {
      return (candidate.data as { data: T[] }).data;
    }
    if (Array.isArray(candidate.items)) return candidate.items as T[];
    if (Array.isArray(candidate.rows)) return candidate.rows as T[];
    if (Array.isArray(candidate.results)) return candidate.results as T[];
  }
  return [];
}

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return null;
  }
  const data = (payload as Record<string, unknown>).data;
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return data as T;
  }
  return payload as T;
}

export function pickValue(
  row: Record<string, unknown>,
  ...keys: string[]
): unknown {
  for (const key of keys) {
    if (row[key] !== undefined) return row[key];
  }
  return undefined;
}
