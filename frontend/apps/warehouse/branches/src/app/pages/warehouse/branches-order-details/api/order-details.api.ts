import { toNumber } from '../utils';
import type { VariantPrefill } from '../types';
import { gatewayApiBase, readJson, toArray, toObject } from './order-details-api.helpers';

export async function fetchCurrentUserLabel(): Promise<string> {
  try {
    const response = await fetch(`${gatewayApiBase()}/auth/me`, {
      credentials: 'include',
    });
    if (!response.ok) return '-';

    const payload = await readJson(response);
    const base = toObject<{
      user?: {
        username?: string;
        name?: string | null;
        surname?: string | null;
      };
      username?: string;
      name?: string | null;
      surname?: string | null;
    }>(payload);
    const user = base?.user ?? base;
    const name = user?.name?.trim() || '';
    const surname = user?.surname?.trim() || '';
    const full = `${name} ${surname}`.trim();
    return full || user?.username || '-';
  } catch {
    return '-';
  }
}

export async function fetchUserDisplayLabel(
  userRef: string | number | null | undefined,
): Promise<string> {
  const raw = String(userRef ?? '').trim();
  if (!raw) return '-';

  const parsedId = Number(raw);
  if (!Number.isInteger(parsedId) || parsedId <= 0) return raw;

  try {
    const response = await fetch(`${gatewayApiBase()}/users/${parsedId}`, {
      credentials: 'include',
    });
    if (!response.ok) return raw;

    const payload = await readJson(response);
    const user = toObject<{
      username?: string;
      name?: string | null;
      surname?: string | null;
    }>(payload);
    if (!user) return raw;

    const fullName = [user.name, user.surname]
      .map((value) => String(value ?? '').trim())
      .filter(Boolean)
      .join(' ');
    return fullName || user.username || raw;
  } catch {
    return raw;
  }
}

export async function fetchVariantPrefill(
  bookVariantId: number,
): Promise<VariantPrefill> {
  const fallback: VariantPrefill = {
    productCode: String(bookVariantId),
    productName: `Variant #${bookVariantId}`,
    salePrice: 0,
  };

  try {
    const response = await fetch(`${gatewayApiBase()}/book-variants/${bookVariantId}`, {
      credentials: 'include',
    });
    if (!response.ok) return fallback;

    const payload = await readJson(response);
    const item = toObject<{
      id: number;
      bookId?: number;
      code?: string;
      title?: string;
      productName?: string | null;
      wholesalePrice?: number | string | null;
      salePrice?: number | string | null;
      retailPrice?: number | string | null;
    }>(payload);

    let productCode = item?.code?.trim() || fallback.productCode;
    let productName = item?.productName?.trim() || item?.title?.trim() || fallback.productName;
    let salePrice =
      toNumber(item?.salePrice) ||
      toNumber(item?.retailPrice) ||
      toNumber(item?.wholesalePrice);

    if (!productCode || !productName || salePrice <= 0) {
      const params = new URLSearchParams({
        q: productCode || String(bookVariantId),
        limit: '20',
      });
      const searchResponse = await fetch(
        `${gatewayApiBase()}/book-variants/search?${params.toString()}`,
        { credentials: 'include' },
      );

      if (searchResponse.ok) {
        const searchPayload = await readJson(searchResponse);
        const matches = toArray<{
          id: number;
          code?: string;
          title?: string;
          productName?: string | null;
          salePrice?: number | string | null;
          retailPrice?: number | string | null;
          wholesalePrice?: number | string | null;
        }>(searchPayload);

        const matched = matches.find((row) => Number(row.id) === bookVariantId) ?? matches[0];
        if (matched) {
          productCode = matched.code?.trim() || productCode || fallback.productCode;
          productName =
            matched.productName?.trim() ||
            matched.title?.trim() ||
            productName ||
            fallback.productName;
          if (salePrice <= 0) {
            salePrice =
              toNumber(matched.salePrice) ||
              toNumber(matched.retailPrice) ||
              toNumber(matched.wholesalePrice);
          }
        }
      }
    }

    const bookId = Number(item?.bookId);
    if (Number.isInteger(bookId) && bookId > 0) {
      const bookResponse = await fetch(`${gatewayApiBase()}/books/${bookId}`, {
        credentials: 'include',
      });
      if (bookResponse.ok) {
        const bookPayload = await readJson(bookResponse);
        const book = toObject<{ productName?: string | null; title?: string }>(
          bookPayload,
        );
        productName = book?.productName?.trim() || book?.title?.trim() || productName;
      }
    }

    return {
      productCode: productCode || fallback.productCode,
      productName: productName || fallback.productName,
      salePrice,
    };
  } catch {
    return fallback;
  }
}
