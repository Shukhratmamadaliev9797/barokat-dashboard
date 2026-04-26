export function gatewayApiBase() {
  return (import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api').replace(
    /\/$/,
    '',
  );
}

export async function readJson(response: Response): Promise<unknown> {
  return response.json().catch(() => null);
}

export function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }
  return [];
}

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = (payload as { data?: unknown }).data;
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return data as T;
  }
  return payload as T;
}
