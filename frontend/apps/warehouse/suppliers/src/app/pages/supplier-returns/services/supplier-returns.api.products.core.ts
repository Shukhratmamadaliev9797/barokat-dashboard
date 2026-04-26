import type { ProductSearchItem } from './supplier-returns.api.types';
import {
  gatewayApiBase,
  gatewayApiCandidates,
  parseList,
  toObject,
} from './supplier-returns.api.helpers';

export async function searchProducts(
  query: string,
  mode: 'code' | 'name' | 'qrcode',
): Promise<ProductSearchItem[]> {
  if (!query.trim()) return [];
  const params = new URLSearchParams();
  params.set('q', query.trim());
  params.set('limit', '50');
  const response = await fetch(
    `${gatewayApiBase()}/book-variants/search?${params.toString()}`,
    { credentials: 'include' },
  );
  if (!response.ok) return [];
  const list = parseList<Record<string, unknown>>(
    await response.json().catch(() => null),
  );
  return list
    .map((item) => mapProductSearchItem(item, mode))
    .filter((item): item is ProductSearchItem => item !== null);
}

export function mapProductSearchItem(
  item: Record<string, unknown>,
  mode: 'code' | 'name' | 'qrcode',
): ProductSearchItem | null {
  const id = Number(item.id);
  const title = String(item.title ?? item.productName ?? '').trim();
  if (!id || !title) return null;
  const code = item.code ? String(item.code) : '';
  const barcode = item.barcode ? String(item.barcode) : '';
  const variantText = String(item.variantText ?? '').trim();
  const subtitle =
    mode === 'qrcode'
      ? barcode
      : mode === 'code'
        ? code
        : [code, barcode, variantText].filter(Boolean).join(' • ');
  const fallbackUnit =
    mode === 'name' && variantText.includes('·')
      ? String(variantText.split('·')[0] ?? '').trim()
      : '';
  const unit = String(item.unit ?? '').trim() || fallbackUnit || 'dona';
  const price = Number(
    item.retailPrice ??
      item.salePrice ??
      item.incomingPrice ??
      item.wholesalePrice ??
      item.supplierPrice ??
      item.costPrice ??
      0,
  );
  return {
    id,
    title,
    subtitle,
    unit,
    stock: Number(item.currentStock ?? item.stock ?? 0),
    price: Number.isFinite(price) ? price : 0,
    barcode,
    code,
    incomingPrice: Number(item.incomingPrice ?? item.costPrice ?? 0),
    wholesalePrice: Number(item.wholesalePrice ?? 0),
    salePrice: Number(item.salePrice ?? 0),
    retailPrice: Number(item.retailPrice ?? 0),
  };
}

function buildProductSubtitle(
  mode: 'code' | 'name' | 'qrcode',
  code: string,
  barcode: string,
) {
  return mode === 'qrcode'
    ? barcode
    : mode === 'code'
      ? code
      : [code, barcode].filter(Boolean).join(' • ');
}

export async function fetchVariantBySearchId(
  variantId: number,
  mode: 'code' | 'name' | 'qrcode',
): Promise<ProductSearchItem | null> {
  for (const base of gatewayApiCandidates()) {
    const params = new URLSearchParams();
    params.set('q', String(variantId));
    params.set('limit', '20');
    const response = await fetch(
      `${base}/book-variants/search?${params.toString()}`,
      { credentials: 'include' },
    ).catch(() => null);
    if (!response?.ok) continue;
    const list = parseList<Record<string, unknown>>(
      await response.json().catch(() => null),
    );
    const exact = list.find((row) => Number(row.id ?? 0) === variantId) ?? null;
    if (!exact) continue;
    const mapped = mapProductSearchItem(exact, mode);
    if (mapped) return mapped;
  }
  return null;
}

export async function fetchVariantFallbackById(
  variantId: number,
  mode: 'code' | 'name' | 'qrcode',
): Promise<ProductSearchItem | null> {
  for (const base of gatewayApiCandidates()) {
    const variantResponse = await fetch(`${base}/book-variants/${variantId}`, {
      credentials: 'include',
    }).catch(() => null);
    if (!variantResponse?.ok) continue;

    const payload = toObject<Record<string, unknown>>(
      await variantResponse.json().catch(() => null),
    );
    if (!payload) continue;

    const code = String(payload.code ?? '').trim();
    const barcode = String(payload.barcode ?? '').trim();
    const title = code || barcode || `Variant #${variantId}`;
    return {
      id: variantId,
      title,
      subtitle: buildProductSubtitle(mode, code, barcode),
      unit: String(payload.unit ?? '').trim() || 'dona',
      stock: 0,
      price: Number(
        payload.retailPrice ??
          payload.salePrice ??
          payload.wholesalePrice ??
          payload.incomingPrice ??
          payload.supplierPrice ??
          payload.costPrice ??
          0,
      ),
      barcode: barcode || undefined,
      code: code || undefined,
      incomingPrice: Number(payload.incomingPrice ?? payload.costPrice ?? 0),
      wholesalePrice: Number(payload.wholesalePrice ?? 0),
      salePrice: Number(payload.salePrice ?? 0),
      retailPrice: Number(payload.retailPrice ?? 0),
    };
  }
  return null;
}
