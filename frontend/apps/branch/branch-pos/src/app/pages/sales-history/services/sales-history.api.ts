import type { SaleDocumentListItem, SaleDocumentListResponse, SaleDocumentStatus } from '../types';
import { extractErrorMessage } from '../utils';

function posApiBase() {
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

export async function fetchSalesHistory(status: '' | SaleDocumentStatus) {
  const pageSize = 100;
  let currentPage = 1;
  let totalPages = 1;
  let totalCount = 0;
  const allRows: SaleDocumentListItem[] = [];

  do {
    const params = new URLSearchParams({
      page: String(currentPage),
      limit: String(pageSize),
    });
    if (status) params.set('status', status);
    const response = await requestJson<SaleDocumentListResponse>(
      `/branch-sale-documents?${params.toString()}`,
    );
    if (currentPage === 1) {
      totalCount = Number(response.count ?? 0);
      totalPages = Math.max(1, Number(response.totalPages ?? 1));
    }
    const rows = Array.isArray(response.results) ? response.results : [];
    allRows.push(...rows);
    if (rows.length === 0) break;
    currentPage += 1;
  } while (currentPage <= totalPages);

  return {
    count: totalCount || allRows.length,
    results: allRows,
    totalPages: 1,
    page: 1,
    limit: allRows.length || pageSize,
  } as SaleDocumentListResponse;
}
