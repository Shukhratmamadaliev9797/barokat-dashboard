import type {
  CashFlowItem,
  CashFlowListResponse,
  CreateCashFlowPayload,
} from '../types/cash-flow.types';
import {
  parseResponseJson,
  resolveApiBases,
  toErrorMessage,
} from './cash-flow.api-base';

type CashFlowListQuery = {
  page?: number;
  limit?: number;
  dateFrom?: string;
  dateTo?: string;
  q?: string;
  status?: 'confirmed' | 'cancelled';
};

export async function createCashFlow(
  apiBase: string,
  payload: CreateCashFlowPayload,
): Promise<CashFlowItem> {
  return withCashFlowFallback<CashFlowItem>(
    apiBase,
    '/cash-flows',
    {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    },
    "Kassa hujjatini saqlab bo'lmadi",
  );
}

export async function updateCashFlow(
  apiBase: string,
  id: number,
  payload: CreateCashFlowPayload,
): Promise<CashFlowItem> {
  return withCashFlowFallback<CashFlowItem>(
    apiBase,
    `/cash-flows/${id}`,
    {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    },
    "Kassa hujjatini tahrirlab bo'lmadi",
  );
}

export async function fetchCashFlowOne(
  apiBase: string,
  id: number,
): Promise<CashFlowItem> {
  return withCashFlowFallback<CashFlowItem>(
    apiBase,
    `/cash-flows/${id}`,
    { credentials: 'include' },
    "Kassa hujjatini yuklab bo'lmadi",
  );
}

export async function deleteCashFlow(
  apiBase: string,
  id: number,
): Promise<void> {
  await withCashFlowFallback<null>(
    apiBase,
    `/cash-flows/${id}`,
    { method: 'DELETE', credentials: 'include' },
    "Kassa hujjatini o'chirib bo'lmadi",
    true,
  );
}

export async function fetchCashFlows(
  apiBase: string,
  query?: CashFlowListQuery,
): Promise<CashFlowListResponse> {
  const params = new URLSearchParams();
  if (query?.page) params.set('page', String(query.page));
  if (query?.limit) params.set('limit', String(query.limit));
  if (query?.dateFrom) params.set('dateFrom', query.dateFrom);
  if (query?.dateTo) params.set('dateTo', query.dateTo);
  if (query?.q?.trim()) params.set('q', query.q.trim());
  if (query?.status) params.set('status', query.status);

  const suffix = params.toString();
  const data = await withCashFlowFallback<unknown>(
    apiBase,
    `/cash-flows${suffix ? `?${suffix}` : ''}`,
    { credentials: 'include' },
    "Kassa hujjatlarini yuklab bo'lmadi",
  );

  if (!data || typeof data !== 'object') {
    return { count: 0, results: [], page: 1, limit: 20, totalPages: 1 };
  }

  return {
    count: Number((data as { count?: unknown }).count ?? 0),
    results: Array.isArray((data as { results?: unknown }).results)
      ? ((data as { results: CashFlowItem[] }).results ?? [])
      : [],
    page: Number((data as { page?: unknown }).page ?? 1),
    limit: Number((data as { limit?: unknown }).limit ?? 20),
    totalPages: Number((data as { totalPages?: unknown }).totalPages ?? 1),
  };
}

async function withCashFlowFallback<T>(
  primaryBase: string,
  path: string,
  init: RequestInit,
  fallbackErrorMessage: string,
  allowNoContent = false,
): Promise<T> {
  const apiBases = resolveApiBases(primaryBase);
  let lastError: Error | null = null;

  for (const base of apiBases) {
    try {
      const response = await fetch(`${base}${path}`, init);
      const data = await parseResponseJson(response);
      if (response.ok) {
        if (allowNoContent) return null as T;
        return data as T;
      }
      if (response.status === 404) continue;
      throw new Error(toErrorMessage(data, fallbackErrorMessage));
    } catch (error) {
      lastError =
        error instanceof Error ? error : new Error(fallbackErrorMessage);
    }
  }

  throw lastError ?? new Error(fallbackErrorMessage);
}
