import { supplierApiBase } from '../../suppliers/services/suppliers.api';

export { supplierApiBase };

export const GATEWAY_API_DEFAULT_URL = 'http://localhost:9000/api';
export const GATEWAY_API_LEGACY_URL = 'http://localhost:9000/api';

export function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    GATEWAY_API_DEFAULT_URL
  ).replace(/\/$/, '');
}

export function gatewayApiCandidates() {
  return Array.from(
    new Set(
      [
        import.meta.env.VITE_GATEWAY_API_URL,
        import.meta.env.VITE_ROOT_API_URL,
        GATEWAY_API_DEFAULT_URL,
        GATEWAY_API_LEGACY_URL,
      ]
        .map((value) =>
          String(value ?? '')
            .trim()
            .replace(/\/$/, ''),
        )
        .filter(Boolean),
    ),
  );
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
  if (!payload || typeof payload !== 'object' || Array.isArray(payload))
    return null;
  const data = (payload as Record<string, unknown>).data;
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return data as T;
  }
  return payload as T;
}
