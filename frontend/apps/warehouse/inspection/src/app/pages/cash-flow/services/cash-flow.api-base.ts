const GATEWAY_API_DEFAULT_URL = 'http://localhost:9000/api';
const MAIN_WAREHOUSE_API_DEFAULT_URL = 'http://localhost:9000/api';
const INSPECTION_API_DEFAULT_URL = 'http://localhost:9000/api';

export function paymentsApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_MAIN_WAREHOUSE_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    GATEWAY_API_DEFAULT_URL
  ).replace(/\/$/, '');
}

export function resolveApiBases(primaryBase: string): string[] {
  const candidates = [
    primaryBase?.replace(/\/$/, ''),
    import.meta.env.VITE_GATEWAY_API_URL?.replace(/\/$/, ''),
    import.meta.env.VITE_MAIN_WAREHOUSE_API_URL?.replace(/\/$/, ''),
    import.meta.env.VITE_ROOT_API_URL?.replace(/\/$/, ''),
    MAIN_WAREHOUSE_API_DEFAULT_URL,
    INSPECTION_API_DEFAULT_URL,
    GATEWAY_API_DEFAULT_URL,
  ].filter(Boolean) as string[];

  return [...new Set(candidates)];
}

export function toErrorMessage(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== 'object') return fallback;
  const message = (payload as { message?: unknown }).message;
  if (Array.isArray(message)) return message.join(', ');
  if (typeof message === 'string' && message.trim()) return message;
  return fallback;
}

export async function parseResponseJson(response: Response): Promise<unknown> {
  return response.json().catch(() => null);
}
