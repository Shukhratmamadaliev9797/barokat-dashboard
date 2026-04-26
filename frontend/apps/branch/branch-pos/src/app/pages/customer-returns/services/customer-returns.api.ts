import type { SaleDocumentListResponse } from '../types';
import { extractErrorMessage } from '../utils';

export function posApiBase() {
  return (import.meta.env.VITE_BRANCH_POS_API_URL ?? 'http://localhost:9000/api').replace(
    /\/$/,
    '',
  );
}

async function requestJson<T>(path: string): Promise<T> {
  const response = await fetch(`${posApiBase()}${path}`, {
    credentials: 'include',
    headers: { Accept: 'application/json' },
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

export async function fetchAllReturnedSaleDocuments() {
  const pageSize = 100;
  let page = 1;
  let totalPages = 1;
  const allRows = [];

  do {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(pageSize),
    });
    const response = await requestJson<SaleDocumentListResponse>(
      `/branch-sale-documents?${params.toString()}`,
    );
    totalPages = Math.max(1, Number(response.totalPages ?? 1));
    allRows.push(...(Array.isArray(response.results) ? response.results : []));
    page += 1;
  } while (page <= totalPages);

  return allRows.filter(
    (row) => row.status === 'returned_partial' || row.status === 'returned_full',
  );
}
