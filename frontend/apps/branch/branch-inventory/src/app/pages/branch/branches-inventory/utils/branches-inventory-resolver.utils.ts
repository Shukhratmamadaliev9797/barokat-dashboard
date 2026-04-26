import { fetchBookById, fetchBookVariantById } from '../services';
import type { BookPayload, VariantLabel, VariantPayload } from '../types';

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;

  const data = (payload as { data?: unknown }).data;
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return data as T;
  }

  return payload as T;
}

export async function resolveVariantLabel(
  bookVariantId: number,
): Promise<VariantLabel> {
  const fallback = {
    productCode: String(bookVariantId),
    productName: `Variant #${bookVariantId}`,
    categoryId: null,
    categoryName: '',
  };

  try {
    const variantRaw = await fetchBookVariantById(bookVariantId);
    if (!variantRaw) {
      return fallback;
    }

    const variantPayload = toObject<VariantPayload>(variantRaw);

    let productCode = variantPayload?.code?.trim() || fallback.productCode;
    let productName =
      variantPayload?.productName?.trim() ||
      variantPayload?.title?.trim() ||
      fallback.productName;
    let categoryId = normalizeId(variantPayload?.categoryId);

    const bookId = Number(variantPayload?.bookId);
    if (Number.isInteger(bookId) && bookId > 0) {
      const bookRaw = await fetchBookById(bookId);
      if (bookRaw) {
        const bookPayload = toObject<BookPayload>(bookRaw);
        productName =
          bookPayload?.productName?.trim() ||
          bookPayload?.title?.trim() ||
          productName;
        categoryId = normalizeId(bookPayload?.categoryId) ?? categoryId;
      }
    }

    return {
      productCode: productCode || fallback.productCode,
      productName: productName || fallback.productName,
      categoryId,
      categoryName: '',
    };
  } catch {
    return fallback;
  }
}

function normalizeId(value: unknown): number | null {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}
