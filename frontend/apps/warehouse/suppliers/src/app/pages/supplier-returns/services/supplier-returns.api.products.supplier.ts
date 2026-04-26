import type {
  ProductSearchItem,
  PurchaseReceiptDetail,
  PurchaseReceiptListItem,
} from './supplier-returns.api.types';
import {
  gatewayApiCandidates,
  parseList,
  toObject,
} from './supplier-returns.api.helpers';
import {
  fetchVariantBySearchId,
  fetchVariantFallbackById,
  mapProductSearchItem,
} from './supplier-returns.api.products.core';

async function fetchSupplierVariantIds(supplierId: number): Promise<number[]> {
  const params = new URLSearchParams();
  params.set('page', '1');
  params.set('limit', '100');
  params.set('supplierId', String(supplierId));
  let receipts: PurchaseReceiptListItem[] = [];

  for (const base of gatewayApiCandidates()) {
    const listResponse = await fetch(
      `${base}/purchase-receipts?${params.toString()}`,
      { credentials: 'include' },
    ).catch(() => null);
    if (!listResponse?.ok) continue;
    const listPayload = await listResponse.json().catch(() => null);
    receipts = parseList<PurchaseReceiptListItem>(listPayload);
    if (receipts.length > 0) break;
  }
  if (receipts.length === 0) return [];

  const detailResults = await Promise.all(
    receipts.slice(0, 100).map(async (receipt) => {
      const id = Number(receipt.id ?? 0);
      if (!id) return [];
      let detail: PurchaseReceiptDetail | null = null;

      for (const base of gatewayApiCandidates()) {
        const detailResponse = await fetch(`${base}/purchase-receipts/${id}`, {
          credentials: 'include',
        }).catch(() => null);
        if (!detailResponse?.ok) continue;
        const payload = await detailResponse.json().catch(() => null);
        detail = toObject<PurchaseReceiptDetail>(payload);
        if (detail) break;
      }

      return (detail?.lines ?? [])
        .map((line) => Number(line.bookVariantId ?? 0))
        .filter((variantId) => Number.isInteger(variantId) && variantId > 0);
    }),
  );
  return Array.from(new Set(detailResults.flat()));
}

export async function searchProductsBySupplier(
  supplierId: number,
  query: string,
  mode: 'code' | 'name' | 'qrcode',
): Promise<ProductSearchItem[]> {
  if (!supplierId || supplierId <= 0) return [];
  const supplierVariantIds = await fetchSupplierVariantIds(supplierId);
  if (supplierVariantIds.length === 0) return [];
  const supplierVariantIdSet = new Set(supplierVariantIds);

  if (query.trim()) {
    const params = new URLSearchParams();
    params.set('q', query.trim());
    params.set('limit', '50');

    for (const base of gatewayApiCandidates()) {
      const response = await fetch(
        `${base}/book-variants/search?${params.toString()}`,
        { credentials: 'include' },
      ).catch(() => null);
      if (!response?.ok) continue;
      const list = parseList<Record<string, unknown>>(
        await response.json().catch(() => null),
      );
      const filtered = list
        .map((item) => mapProductSearchItem(item, mode))
        .filter((item): item is ProductSearchItem => item !== null)
        .filter((item) => supplierVariantIdSet.has(item.id));
      if (filtered.length > 0) return filtered;
    }
    return [];
  }

  const variants = await Promise.all(
    supplierVariantIds.slice(0, 50).map(async (variantId) => {
      const bySearch = await fetchVariantBySearchId(variantId, mode);
      if (bySearch) return bySearch;
      const byId = await fetchVariantFallbackById(variantId, mode);
      if (byId) return byId;
      return {
        id: variantId,
        title: `Variant #${variantId}`,
        subtitle: '',
        unit: 'dona',
        stock: 0,
        price: 0,
      } satisfies ProductSearchItem;
    }),
  );

  return variants
    .filter((item): item is ProductSearchItem => item !== null)
    .filter(
      (item, index, arr) =>
        arr.findIndex((candidate) => candidate.id === item.id) === index,
    );
}

export async function fetchProductMetaByIds(
  ids: number[],
): Promise<Record<number, ProductSearchItem>> {
  const uniqueIds = Array.from(
    new Set(
      ids
        .map((id) => Number(id))
        .filter((id) => Number.isInteger(id) && id > 0),
    ),
  );
  if (!uniqueIds.length) return {};

  const result: Record<number, ProductSearchItem> = {};
  await Promise.all(
    uniqueIds.map(async (variantId) => {
      const bySearch = await fetchVariantBySearchId(variantId, 'name');
      if (bySearch) {
        result[variantId] = bySearch;
        return;
      }
      const byId = await fetchVariantFallbackById(variantId, 'name');
      if (byId) result[variantId] = byId;
    }),
  );
  return result;
}
