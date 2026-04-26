import {
  fetchProductMetaByIds,
  fetchSupplierOptions,
  fetchSupplierReturnById,
  searchProductsBySupplier,
  type ProductSearchItem,
  type SupplierOption,
} from '../../services/supplier-returns.api';
import type { ReturnLine } from '../types';
import { EMPTY_LINE, mapPaymentTypeFromApi, toWholeNumberString } from '../utils';

export async function loadSupplierOptions(): Promise<SupplierOption[]> {
  return fetchSupplierOptions();
}

export async function loadSupplierReturnForEdit(editReturnId: number): Promise<{
  supplierId: string;
  paymentType: "So'm" | 'Dollar' | 'Karta';
  lines: ReturnLine[];
} | null> {
  const detail = await fetchSupplierReturnById(editReturnId);
  if (!detail) return null;

  const variantIds = detail.lines
    .map((line) => Number(line.bookVariantId ?? 0))
    .filter((id) => Number.isInteger(id) && id > 0);
  const productMetaById = await fetchProductMetaByIds(variantIds).catch(() => ({}));

  const lines: ReturnLine[] =
    detail.lines.length > 0
      ? detail.lines.map((line, index) => ({
          id: index + 1,
          productId: line.bookVariantId,
          product: line.productName ?? '',
          unit:
            line.unit ?? productMetaById[Number(line.bookVariantId ?? 0)]?.unit ?? 'dona',
          stock: Number(productMetaById[Number(line.bookVariantId ?? 0)]?.stock ?? 0),
          batch: '',
          packCount: '1',
          qty: toWholeNumberString(line.quantity),
          price: String(line.price ?? ''),
        }))
      : [EMPTY_LINE(1)];

  return {
    supplierId: String(detail.supplierId),
    paymentType: mapPaymentTypeFromApi(detail.paymentType),
    lines,
  };
}

export async function searchSupplierProducts(
  supplierId: string,
  query: string,
  searchMode: 'name' | 'barcode',
): Promise<ProductSearchItem[]> {
  return searchProductsBySupplier(Number(supplierId), query, searchMode);
}
