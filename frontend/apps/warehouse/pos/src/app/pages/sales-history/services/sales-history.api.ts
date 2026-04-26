import { extractErrorMessage } from '../../../shared/network/utils/error-message';
import type {
  SaleDocumentListItem,
  SaleDocumentListResponse,
} from '../types/sales-history.types';

function posApiBase() {
  return (import.meta.env.VITE_POS_API_URL ?? 'http://localhost:9000/api').replace(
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

export async function fetchSalesHistoryRows(): Promise<SaleDocumentListItem[]> {
  const pageSize = 100;
  let currentPage = 1;
  let totalPages = 1;
  const allRows: SaleDocumentListItem[] = [];

  do {
    const params = new URLSearchParams({
      page: String(currentPage),
      limit: String(pageSize),
    });
    const response = await requestJson<SaleDocumentListResponse>(
      `/sale-documents?${params.toString()}`,
    );

    if (currentPage === 1) {
      totalPages = Math.max(1, Number(response.totalPages ?? 1));
    }

    const rows = Array.isArray(response.results) ? response.results : [];
    allRows.push(...rows);
    if (rows.length === 0) break;
    currentPage += 1;
  } while (currentPage <= totalPages);

  return allRows.filter(
    (row) =>
      row.status === 'confirmed' ||
      row.status === 'returned_partial' ||
      row.status === 'returned_full',
  );
}
