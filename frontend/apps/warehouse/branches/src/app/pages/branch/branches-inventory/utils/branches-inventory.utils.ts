import { gatewayApiBase, readJson } from '../../../../services/branches.api.shared';
import type {
  InventoryBookPayload,
  InventoryVariantLabel,
  InventoryVariantPayload,
} from '../types';

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = (payload as { data?: unknown }).data;
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return data as T;
  }
  return payload as T;
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

export async function resolveVariantLabel(
  bookVariantId: number,
): Promise<InventoryVariantLabel> {
  const fallback = {
    productCode: String(bookVariantId),
    productName: `Variant #${bookVariantId}`,
  };

  try {
    const variantResponse = await fetch(
      `${gatewayApiBase()}/book-variants/${bookVariantId}`,
      { credentials: 'include' },
    );
    if (!variantResponse.ok) return fallback;

    const variantPayload = toObject<InventoryVariantPayload>(
      await readJson(variantResponse),
    );

    const productCode = variantPayload?.code?.trim() || fallback.productCode;
    let productName =
      variantPayload?.productName?.trim() ||
      variantPayload?.title?.trim() ||
      fallback.productName;

    const bookId = Number(variantPayload?.bookId);
    if (Number.isInteger(bookId) && bookId > 0) {
      const bookResponse = await fetch(`${gatewayApiBase()}/books/${bookId}`, {
        credentials: 'include',
      });
      if (bookResponse.ok) {
        const bookPayload = toObject<InventoryBookPayload>(
          await readJson(bookResponse),
        );
        productName =
          bookPayload?.productName?.trim() ||
          bookPayload?.title?.trim() ||
          productName;
      }
    }

    return {
      productCode: productCode || fallback.productCode,
      productName: productName || fallback.productName,
    };
  } catch {
    return fallback;
  }
}
