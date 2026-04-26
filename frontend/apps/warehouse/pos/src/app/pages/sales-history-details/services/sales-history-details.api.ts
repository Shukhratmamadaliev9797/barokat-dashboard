import { extractErrorMessage } from '../../../shared/network/utils/error-message';
import type {
  PartyDetails,
  SaleDocumentDetails,
  SaleReturnLineItem,
  SaleReturnListItem,
  SaleReturnListResponse,
} from '../types/sales-history-details.types';
import { resolveFromRecord } from '../utils/sales-history-details.utils';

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

export async function fetchSalesHistoryDetail(
  saleId: number,
): Promise<SaleDocumentDetails> {
  return requestJson<SaleDocumentDetails>(`/sale-documents/${saleId}`);
}

export async function fetchLinkedReturnLines(
  saleId: number,
): Promise<SaleReturnLineItem[]> {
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

  const linked = allReturns.filter(
    (item) => Number(item.saleDocumentId ?? 0) === saleId && item.status === 'confirmed',
  );

  return linked.flatMap((item) => (Array.isArray(item.lines) ? item.lines : []));
}

export async function requestPartyDetails(
  partyType: string,
  partyId: number,
): Promise<PartyDetails | null> {
  const endpoint =
    partyType === 'customer'
      ? 'clients'
      : partyType === 'supplier'
        ? 'suppliers'
        : '';
  if (!endpoint || !Number.isFinite(partyId) || partyId <= 0) return null;

  const response = await fetch(`${gatewayApiBase()}/${endpoint}/${partyId}`, {
    credentials: 'include',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) return null;

  const payload = await response.json().catch(() => null);
  const record =
    payload && typeof payload === 'object'
      ? ((payload as { data?: unknown }).data ?? payload)
      : null;

  const name = resolveFromRecord(record, [
    'name',
    'fullName',
    'customerName',
    'clientName',
    'partyName',
    'displayName',
  ]);
  const phone = resolveFromRecord(record, [
    'phone',
    'telephone',
    'mobile',
    'clientPhone',
    'customerPhone',
    'partyPhone',
  ]);

  return {
    name: name !== '-' ? name : null,
    phone: phone !== '-' ? phone : null,
  };
}
