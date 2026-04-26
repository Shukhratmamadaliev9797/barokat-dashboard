import { extractErrorMessage } from '../../../shared/network/utils/error-message';

function posApiBase() {
  return (import.meta.env.VITE_POS_API_URL ?? 'http://localhost:9000/api').replace(
    /\/$/,
    '',
  );
}

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function mainWarehouseApiBase() {
  return (
    import.meta.env.VITE_MAIN_WAREHOUSE_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

export async function requestJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${posApiBase()}${path}`, {
    credentials: 'include',
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init?.headers ?? {}),
    },
  });

  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text) as unknown;
    } catch {
      payload = text;
    }
  }

  if (!response.ok) throw new Error(extractErrorMessage(payload));
  return payload as T;
}

export async function requestGatewayJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${gatewayApiBase()}${path}`, {
    credentials: 'include',
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init?.headers ?? {}),
    },
  });

  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text) as unknown;
    } catch {
      payload = text;
    }
  }

  if (!response.ok) throw new Error(extractErrorMessage(payload));
  return payload as T;
}

export async function requestMainWarehouseJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${mainWarehouseApiBase()}${path}`, {
    credentials: 'include',
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init?.headers ?? {}),
    },
  });

  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text) as unknown;
    } catch {
      payload = text;
    }
  }

  if (!response.ok) throw new Error(extractErrorMessage(payload));
  return payload as T;
}

export async function requestSaleDocumentDetailsWithFallback<T>(
  id: number,
  init?: RequestInit,
): Promise<T> {
  try {
    return await requestJson<T>(`/sale-documents/${id}`, init);
  } catch {
    return requestGatewayJson<T>(`/sale-documents/${id}`, init);
  }
}

export async function requestSaleReturnJsonWithFallback<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  try {
    return await requestJson<T>(path, init);
  } catch {
    try {
      return await requestGatewayJson<T>(path, init);
    } catch {
      return requestMainWarehouseJson<T>(path, init);
    }
  }
}

export function buildPosApiUrl(path: string): string {
  return `${posApiBase()}${path}`;
}

export function buildGatewayApiUrl(path: string): string {
  return `${gatewayApiBase()}${path}`;
}
