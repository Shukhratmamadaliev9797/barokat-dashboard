import { extractErrorMessage } from '../../../shared/network/utils/error-message';

function posApiBase() {
  return (
    import.meta.env.VITE_BRANCH_POS_API_URL ??
    import.meta.env.VITE_POS_API_URL ??
    'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function normalizeBranchPosPath(path: string): string {
  if (path === '/pos/receipt-template' || path.startsWith('/pos/receipt-template?')) {
    return path;
  }
  if (
    path === '/sale-documents' ||
    path.startsWith('/sale-documents/') ||
    path.startsWith('/sale-documents?')
  ) {
    return path.replace(/^\/sale-documents/, '/branch-sale-documents');
  }
  if (
    path === '/sale-returns' ||
    path.startsWith('/sale-returns/') ||
    path.startsWith('/sale-returns?')
  ) {
    return path.replace(/^\/sale-returns/, '/branch-sale-returns');
  }
  if (path === '/pos' || path.startsWith('/pos/')) {
    return path.replace(/^\/pos/, '/branch-pos');
  }
  return path;
}

export async function requestJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const normalizedPath = normalizeBranchPosPath(path);
  const response = await fetch(`${posApiBase()}${normalizedPath}`, {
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
  const normalizedPath = normalizeBranchPosPath(path);
  const response = await fetch(`${gatewayApiBase()}${normalizedPath}`, {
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
  return requestJson<T>(`/sale-documents/${id}`, init);
}

export async function requestSaleReturnJsonWithFallback<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  return requestJson<T>(path, init);
}

export function buildPosApiUrl(path: string): string {
  return `${posApiBase()}${normalizeBranchPosPath(path)}`;
}

export function buildGatewayApiUrl(path: string): string {
  return `${gatewayApiBase()}${normalizeBranchPosPath(path)}`;
}
