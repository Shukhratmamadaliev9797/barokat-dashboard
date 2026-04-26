import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getServiceForPath } from './path.js';
import { readPreferredLocale } from '@frontend-nx2/shared';

const SERVICE_URLS = {
  root: import.meta.env.VITE_ROOT_API_URL ?? 'http://localhost:9000/api',
  gateway: import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api',
} as const;

function normalizeBaseUrl(value: string): string {
  return String(value ?? '')
    .trim()
    .replace(/\/$/, '');
}

function isLoopbackHost(hostname: string): boolean {
  const normalized = String(hostname ?? '').trim().toLowerCase();
  return (
    normalized === 'localhost' ||
    normalized === '127.0.0.1' ||
    normalized === '::1' ||
    normalized === '[::1]'
  );
}

function resolveRuntimeBaseCandidates(): string[] {
  if (typeof window === 'undefined') return [];
  const protocol = window.location.protocol || 'http:';
  const hostname = window.location.hostname || 'localhost';
  const origin = window.location.origin.replace(/\/$/, '');
  const runtimeCandidates = [`${protocol}//${hostname}:9000/api`];
  if (!isLoopbackHost(hostname)) {
    runtimeCandidates.unshift(`${origin}/api`);
  }
  if (isLoopbackHost(hostname)) {
    runtimeCandidates.push('http://localhost:9000/api');
  }
  return runtimeCandidates.map(normalizeBaseUrl).filter(Boolean);
}

function shouldSkipCandidateOutsideLocal(baseUrl: string): boolean {
  if (typeof window === 'undefined') return false;
  const currentHost = window.location.hostname;
  if (isLoopbackHost(currentHost)) return false;
  try {
    const parsed = new URL(baseUrl, window.location.origin);
    return isLoopbackHost(parsed.hostname);
  } catch {
    return false;
  }
}

function resolveBaseUrlCandidates(service: keyof typeof SERVICE_URLS): string[] {
  const primary = normalizeBaseUrl(SERVICE_URLS[service] ?? SERVICE_URLS.root);
  const fallback =
    service === 'gateway'
      ? normalizeBaseUrl(SERVICE_URLS.root)
      : normalizeBaseUrl(SERVICE_URLS.gateway);
  const all = [primary, fallback, ...resolveRuntimeBaseCandidates()].filter(Boolean);
  return [...new Set(all)].filter((candidate) => !shouldSkipCandidateOutsideLocal(candidate));
}

export function getAccessToken(): string | null {
  return null;
}

export function getRefreshToken(): string | null {
  return null;
}

export function setAuthTokens() {
  // cookies are managed by the backend
}

export function clearAuthTokens() {
  // cookies are managed by the backend
}

const dynamicBaseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const requestArgs: FetchArgs =
    typeof args === 'string' ? { url: args } : { ...args };
  const urlEnd = requestArgs.url;
  const service = getServiceForPath(urlEnd);
  const baseCandidates = resolveBaseUrlCandidates(service);

  let lastResult:
    | {
        data: unknown;
      }
    | {
        error: FetchBaseQueryError;
      }
    | null = null;

  for (const baseUrl of baseCandidates) {
    const baseQuery = fetchBaseQuery({
      baseUrl,
      credentials: 'include',
      prepareHeaders: (headers) => {
        const language = readPreferredLocale() ?? 'uz-Latn';
        if (!headers.has('Accept-Language')) {
          headers.set('Accept-Language', language);
        }
        return headers;
      },
    });

    const result = (await baseQuery(
      requestArgs,
      api,
      extraOptions,
    )) as
      | {
          data: unknown;
        }
      | {
          error: FetchBaseQueryError;
        };
    lastResult = result;

    if (!('error' in result)) {
      return result;
    }

    const status = result.error?.status;
    const isConnectivityError =
      status === 'FETCH_ERROR' || status === 'TIMEOUT_ERROR';
    if (!isConnectivityError) {
      return result;
    }
  }

  return (
    lastResult ?? {
      error: {
        status: 'FETCH_ERROR',
        error: 'No API base URL candidates available',
      } as FetchBaseQueryError,
    }
  );
};

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  return dynamicBaseQuery(args, api, extraOptions);
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Auth', 'User', 'Role', 'Permission', 'BookVariant'],
  keepUnusedDataFor: 30,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  endpoints: () => ({}),
});

export const apiReducerPath = baseApi.reducerPath;
export const apiReducer = baseApi.reducer;
export const apiMiddleware = baseApi.middleware;
