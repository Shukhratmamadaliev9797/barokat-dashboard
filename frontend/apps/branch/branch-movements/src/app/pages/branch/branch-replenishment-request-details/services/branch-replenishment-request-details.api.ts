import type {
  BookDetail,
  BookVariantResponse,
  BranchDetail,
  ReplenishmentRequestResponse,
  SearchVariantItem,
  VariantSnapshot,
} from '../types';
import { toArray, toNumber, toObject } from '../utils';

export function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

export async function readJson(response: Response) {
  return response.json().catch(() => null);
}

export async function fetchRequestById(requestId: number) {
  const response = await fetch(
    `${gatewayApiBase()}/branch/replenishment-requests/${requestId}`,
    { credentials: 'include' },
  );

  if (!response.ok) {
    return null;
  }

  const payload = await readJson(response);
  return toObject<ReplenishmentRequestResponse>(payload);
}

export async function fetchBranchMe() {
  const response = await fetch(`${gatewayApiBase()}/branch/me`, {
    credentials: 'include',
  });

  if (!response.ok) {
    return null;
  }

  const payload = await readJson(response);
  return toObject<BranchDetail>(payload);
}

export async function processRequestStatus(params: {
  requestId: number;
  next: 'rejected' | 'fulfilled';
}) {
  const { requestId, next } = params;
  const endpoint = next === 'fulfilled' ? 'delivered' : 'reject';

  const response = await fetch(
    `${gatewayApiBase()}/branch/replenishment-requests/${requestId}/${endpoint}`,
    {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(
        next === 'rejected' ? { reason: 'Branch user cancelled request' } : {},
      ),
    },
  );

  return response.ok;
}

export async function fetchVariantSnapshot(variantId: number): Promise<VariantSnapshot> {
  let title = `Variant #${variantId}`;
  let wholesalePrice = 0;
  let salePrice = 0;
  let retailPrice = 0;
  let code = '';

  try {
    const variantResponse = await fetch(
      `${gatewayApiBase()}/book-variants/${variantId}`,
      { credentials: 'include' },
    );

    if (!variantResponse.ok) return { title, wholesalePrice, salePrice, retailPrice };

    const variantPayload = await readJson(variantResponse);
    const variant = toObject<BookVariantResponse>(variantPayload);

    title = variant?.productName?.trim() || variant?.title?.trim() || title;
    code = variant?.code?.trim() || '';
    wholesalePrice = toNumber(variant?.wholesalePrice);
    salePrice = toNumber(variant?.salePrice);
    retailPrice = toNumber(variant?.retailPrice);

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

    if ((wholesalePrice <= 0 || salePrice <= 0 || retailPrice <= 0) && code) {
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
          wholesalePrice = wholesalePrice > 0 ? wholesalePrice : toNumber(matched.wholesalePrice);
          salePrice = salePrice > 0 ? salePrice : toNumber(matched.salePrice);
          retailPrice = retailPrice > 0 ? retailPrice : toNumber(matched.retailPrice);
          title = matched.productName?.trim() || matched.title || title;
        }
      }
    }

    return { title, wholesalePrice, salePrice, retailPrice };
  } catch {
    return { title, wholesalePrice, salePrice, retailPrice };
  }
}
