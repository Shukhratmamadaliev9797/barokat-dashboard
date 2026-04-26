import type { SaleDocumentDetails, SaleReturnListItem, SaleReturnListResponse } from '../types';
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

export async function fetchSaleDocumentById(saleId: number) {
  return requestJson<SaleDocumentDetails>(`/branch-sale-documents/${saleId}`);
}

export async function fetchConfirmedReturnedTotalBySaleId(saleId: number) {
  const pageSize = 100;
  let page = 1;
  let totalPages = 1;
  const allReturns: SaleReturnListItem[] = [];

  do {
    const resp = await requestJson<SaleReturnListResponse>(
      `/branch-sale-returns?page=${page}&limit=${pageSize}`,
    );
    allReturns.push(...(Array.isArray(resp.results) ? resp.results : []));
    totalPages = Math.max(1, Number(resp.totalPages ?? 1));
    page += 1;
  } while (page <= totalPages);

  return allReturns
    .filter(
      (item) => Number(item.saleDocumentId ?? 0) === saleId && item.status === 'confirmed',
    )
    .reduce((sum, item) => sum + Number(item.refundTotal ?? 0), 0);
}
