import type {
  BookDetail,
  BookVariantResponse,
  ReplenishmentRequestResponse,
  SearchVariantItem,
  VariantSnapshot,
} from '../types/branch-replenishment-request-details.types';

export function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

export async function readJson(response: Response) {
  return response.json().catch(() => null);
}

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = (payload as { data?: unknown }).data;
  if (data && typeof data === 'object' && !Array.isArray(data)) return data as T;
  return payload as T;
}

export function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }
  return [];
}

export function toNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const parsed = Number(value.replace(/,/g, '').trim());
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
}

export function formatMoney(value: unknown) {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(toNumber(value));
}

export function formatDateTime(value?: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatRequestStatus(status: ReplenishmentRequestResponse['status']) {
  const map: Record<ReplenishmentRequestResponse['status'], string> = {
    submitted: "So'rov qilingan",
    approved: 'Tasdiqlangan',
    rejected: 'Bekor qilingan',
    delivered: 'Qabul qilingan',
    cancelled: 'Bekor qilingan',
  };
  return map[status] ?? status;
}

export function getStatusStyles(status: ReplenishmentRequestResponse['status']) {
  switch (status) {
    case 'approved':
      return {
        borderColor: 'rgba(59,130,246,0.35)',
        color: 'rgb(147,197,253)',
        backgroundColor: 'rgba(59,130,246,0.12)',
      };
    case 'delivered':
      return {
        borderColor: 'rgba(34,197,94,0.35)',
        color: 'rgb(134,239,172)',
        backgroundColor: 'rgba(34,197,94,0.12)',
      };
    case 'rejected':
    case 'cancelled':
      return {
        borderColor: 'rgba(239,68,68,0.35)',
        color: 'rgb(252,165,165)',
        backgroundColor: 'rgba(239,68,68,0.12)',
      };
    default:
      return {
        borderColor: 'rgba(245,158,11,0.35)',
        color: 'rgb(253,230,138)',
        backgroundColor: 'rgba(245,158,11,0.12)',
      };
  }
}

export async function fetchVariantSnapshot(
  variantId: number,
): Promise<VariantSnapshot> {
  let title = `Variant #${variantId}`;
  let unitPrice = 0;
  let code = '';
  try {
    const variantResponse = await fetch(`${gatewayApiBase()}/book-variants/${variantId}`, {
      credentials: 'include',
    });
    if (variantResponse.ok) {
      const variantPayload = await readJson(variantResponse);
      const variant = toObject<BookVariantResponse>(variantPayload);
      title = variant?.productName?.trim() || variant?.title?.trim() || title;
      code = variant?.code?.trim() || '';
      unitPrice =
        toNumber(variant?.wholesalePrice) ||
        toNumber(variant?.salePrice) ||
        toNumber(variant?.retailPrice);

      const bookId = Number(variant?.bookId);
      if (Number.isInteger(bookId) && bookId > 0) {
        const bookResponse = await fetch(`${gatewayApiBase()}/books/${bookId}`, {
          credentials: 'include',
        });
        if (bookResponse.ok) {
          const bookPayload = await readJson(bookResponse);
          const book = toObject<BookDetail>(bookPayload);
          title = book?.productName?.trim() || book?.title?.trim() || title;
        }
      }

      if (unitPrice <= 0 && code) {
        const params = new URLSearchParams({ q: code, limit: '10' });
        const searchResponse = await fetch(
          `${gatewayApiBase()}/book-variants/search?${params.toString()}`,
          { credentials: 'include' },
        );
        if (searchResponse.ok) {
          const searchPayload = await readJson(searchResponse);
          const matches = toArray<SearchVariantItem>(searchPayload);
          const exact = matches.find((item) => Number(item.id) === variantId);
          const matched = exact ?? matches[0];
          if (matched) {
            unitPrice =
              toNumber(matched.wholesalePrice) ||
              toNumber(matched.salePrice) ||
              toNumber(matched.retailPrice);
            title = matched.productName?.trim() || matched.title || title;
          }
        }
      }
    }
  } catch {
    return { title, unitPrice };
  }
  return { title, unitPrice };
}

