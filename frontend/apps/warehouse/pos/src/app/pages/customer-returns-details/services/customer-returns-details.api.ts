import { extractErrorMessage } from '../../../shared/network/utils/error-message';
import type {
  SaleDocumentDetails,
  SaleReturnLineItem,
  SaleReturnListItem,
  SaleReturnListResponse,
} from '../types/customer-returns-details.types';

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

export async function fetchCustomerReturnDetailsData(saleId: number): Promise<{
  data: SaleDocumentDetails;
  returnedTotal: number;
  linkedReturnLines: SaleReturnLineItem[];
}> {
  const docPromise = requestJson<SaleDocumentDetails>(`/sale-documents/${saleId}`);

  const pageSize = 100;
  let page = 1;
  let totalPages = 1;
  const allReturns: SaleReturnListItem[] = [];

  do {
    const resp = await requestJson<SaleReturnListResponse>(
      `/sale-returns?page=${page}&limit=${pageSize}`,
    );
    allReturns.push(...(Array.isArray(resp.results) ? resp.results : []));
    totalPages = Math.max(1, Number(resp.totalPages ?? 1));
    page += 1;
  } while (page <= totalPages);

  const data = await docPromise;
  const linked = allReturns.filter(
    (item) => Number(item.saleDocumentId ?? 0) === saleId && item.status === 'confirmed',
  );
  const returnedTotal = linked.reduce(
    (sum, item) => sum + Number(item.refundTotal ?? 0),
    0,
  );
  const linkedReturnLines = linked.flatMap((item) =>
    Array.isArray(item.lines) ? item.lines : [],
  );

  return { data, returnedTotal, linkedReturnLines };
}
