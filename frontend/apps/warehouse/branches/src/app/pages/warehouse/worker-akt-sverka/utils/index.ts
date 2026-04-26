export function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    'http://localhost:9000/api'
  )
    .toString()
    .trim()
    .replace(/\/$/, '');
}

export function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
  }
  return [];
}

export function formatMoney(value: number, currency: 'UZS' | 'USD') {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: currency === 'USD' ? 2 : 0,
    maximumFractionDigits: currency === 'USD' ? 2 : 0,
  }).format(Number(value ?? 0));
}

