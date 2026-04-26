export function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

export function coreSettingsApiBase() {
  return (
    import.meta.env.VITE_CORE_SETTINGS_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function readCsrfTokenFromCookie(): string {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(/(?:^|;\s*)csrf_token=([^;]+)/);
  if (!match?.[1]) return '';
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

function withCsrfHeader(init?: RequestInit): RequestInit {
  const method = (init?.method ?? 'GET').toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return init ?? {};
  }

  const token = readCsrfTokenFromCookie();
  if (!token) return init ?? {};

  const headers = new Headers(init?.headers ?? undefined);
  if (!headers.has('X-CSRF-Token') && !headers.has('x-csrf-token')) {
    headers.set('X-CSRF-Token', token);
  }

  return {
    ...(init ?? {}),
    headers,
  };
}

export async function requestExchangeRateApi(
  path: string,
  init?: RequestInit,
): Promise<Response> {
  const initWithCsrf = withCsrfHeader(init);
  const options: RequestInit = {
    credentials: 'include',
    cache: 'no-store',
    ...initWithCsrf,
  };

  let primary = await fetch(`${gatewayApiBase()}${path}`, options);
  if (primary.status === 304) {
    primary = await fetch(`${gatewayApiBase()}${path}`, {
      ...options,
      cache: 'reload',
    });
  }
  if (primary.status !== 404) return primary;
  let fallback = await fetch(`${coreSettingsApiBase()}${path}`, options);
  if (fallback.status === 304) {
    fallback = await fetch(`${coreSettingsApiBase()}${path}`, {
      ...options,
      cache: 'reload',
    });
  }
  return fallback;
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
  if (data && typeof data === 'object' && !Array.isArray(data))
    return data as T;
  return payload as T;
}

export async function readJson(response: Response) {
  return response.json().catch(() => null);
}
