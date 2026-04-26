import type {
  SaleDocumentListItem,
  SaleDocumentListResponse,
} from '../types/customer-returns.types';

const DEFAULT_ERROR = 'Noma`lum xatolik';
const DEFAULT_LOAD_ERROR = 'Qaytarishlar ro`yxati yuklanmadi';

function posApiBase() {
  return (
    import.meta.env.VITE_POS_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function extractErrorMessage(value: unknown): string {
  if (!value) return DEFAULT_ERROR;
  if (typeof value === 'string') return value;

  if (typeof value === 'object') {
    const maybe = value as { message?: unknown; error?: unknown };
    if (typeof maybe.message === 'string') return maybe.message;
    if (Array.isArray(maybe.message) && maybe.message.length > 0) {
      return String(maybe.message[0]);
    }
    if (typeof maybe.error === 'string') return maybe.error;
  }

  return DEFAULT_ERROR;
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

export async function fetchCustomerReturns(): Promise<SaleDocumentListItem[]> {
  const pageSize = 100;
  let page = 1;
  let totalPages = 1;
  const allRows: SaleDocumentListItem[] = [];

  do {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(pageSize),
    });

    const response = await requestJson<SaleDocumentListResponse>(
      `/sale-documents?${params.toString()}`,
    );

    totalPages = Math.max(1, Number(response.totalPages ?? 1));
    allRows.push(...(Array.isArray(response.results) ? response.results : []));
    page += 1;
  } while (page <= totalPages);

  return allRows.filter(
    (row) =>
      row.status === 'returned_partial' || row.status === 'returned_full',
  );
}

export function getCustomerReturnsErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : DEFAULT_LOAD_ERROR;
}
