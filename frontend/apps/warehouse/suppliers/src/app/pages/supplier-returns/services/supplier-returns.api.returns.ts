import type {
  CreateSupplierReturnPayload,
  SupplierReturnDetail,
  SupplierReturnListItem,
} from './supplier-returns.api.types';
import {
  gatewayApiBase,
  parseList,
  supplierApiBase,
  toObject,
} from './supplier-returns.api.helpers';

export async function createSupplierReturn(payload: CreateSupplierReturnPayload) {
  const response = await fetch(`${gatewayApiBase()}/supplier-returns`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const errorPayload = await response.json().catch(() => null);
    const message =
      (errorPayload &&
      typeof errorPayload === 'object' &&
      typeof (errorPayload as { message?: unknown }).message === 'string'
        ? (errorPayload as { message: string }).message
        : null) ?? 'Tovar qaytarish hujjatini saqlab bo‘lmadi';
    throw new Error(message);
  }
  return response.json().catch(() => null);
}

export async function updateSupplierReturn(
  id: number,
  payload: CreateSupplierReturnPayload,
) {
  if (!id || id <= 0) throw new Error('Tovar qaytarish hujjati topilmadi');
  const requestUrl = `/supplier-returns/${id}`;
  const urls = [`${gatewayApiBase()}${requestUrl}`, `${supplierApiBase()}${requestUrl}`];
  for (const url of urls) {
    const response = await fetch(url, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    }).catch(() => null);
    if (!response) continue;
    if (!response.ok) {
      const errorPayload = await response.json().catch(() => null);
      const message =
        (errorPayload &&
        typeof errorPayload === 'object' &&
        typeof (errorPayload as { message?: unknown }).message === 'string'
          ? (errorPayload as { message: string }).message
          : null) ?? 'Tovar qaytarish hujjatini yangilab bo‘lmadi';
      if (response.status === 404 || response.status === 503) continue;
      throw new Error(message);
    }
    return response.json().catch(() => null);
  }
  throw new Error('Tovar qaytarish hujjatini yangilab bo‘lmadi');
}

export async function fetchSupplierReturns(options?: {
  query?: string;
  status?: string;
  page?: number;
  limit?: number;
}): Promise<SupplierReturnListItem[]> {
  const params = new URLSearchParams();
  params.set('page', String(options?.page ?? 1));
  const safeLimit = Math.min(100, Math.max(1, Number(options?.limit ?? 100)));
  params.set('limit', String(safeLimit));
  if (options?.status) params.set('status', options.status);

  const requestUrl = `/supplier-returns?${params.toString()}`;
  const urls = [`${gatewayApiBase()}${requestUrl}`, `${supplierApiBase()}${requestUrl}`];
  let list: Record<string, unknown>[] = [];
  for (const url of urls) {
    const response = await fetch(url, { credentials: 'include' }).catch(() => null);
    if (!response?.ok) continue;
    const payload = await response.json().catch(() => null);
    list = parseList<Record<string, unknown>>(payload);
    if (list.length > 0) break;
  }
  if (list.length === 0) return [];

  const normalized = list
    .map((item) => {
      const id = Number(item.id);
      const documentNumber = String(item.documentNumber ?? '').trim();
      const supplierId = Number(item.supplierId ?? 0);
      const status = String(item.status ?? '').trim() as SupplierReturnListItem['status'];
      const paymentType = String(item.paymentType ?? '').trim() as SupplierReturnListItem['paymentType'];
      if (!id || !documentNumber || !supplierId || !status || !paymentType) return null;
      return {
        id,
        documentNumber,
        supplierId,
        status,
        paymentType,
        returnDate: String(item.returnDate ?? item.createdAt ?? ''),
        totalAmount: String(item.totalAmount ?? '0'),
        createdAt: String(item.createdAt ?? ''),
      } satisfies SupplierReturnListItem;
    })
    .filter((item): item is SupplierReturnListItem => item !== null);

  const normalizedQuery = (options?.query ?? '').trim().toLowerCase();
  if (!normalizedQuery) return normalized;
  return normalized.filter((item) =>
    `${item.documentNumber} ${item.paymentType}`.toLowerCase().includes(normalizedQuery),
  );
}

export async function fetchSupplierReturnById(
  id: number,
): Promise<SupplierReturnDetail | null> {
  if (!id || id <= 0) return null;
  const requestUrl = `/supplier-returns/${id}`;
  const urls = [`${gatewayApiBase()}${requestUrl}`, `${supplierApiBase()}${requestUrl}`];
  for (const url of urls) {
    const response = await fetch(url, { credentials: 'include' }).catch(() => null);
    if (!response?.ok) continue;
    const payload = toObject<Record<string, unknown>>(
      await response.json().catch(() => null),
    );
    if (!payload || typeof payload !== 'object') continue;
    return {
      id: Number(payload.id ?? 0),
      documentNumber: String(payload.documentNumber ?? ''),
      supplierId: Number(payload.supplierId ?? 0),
      status: String(payload.status ?? 'confirmed') as SupplierReturnDetail['status'],
      paymentType: String(payload.paymentType ?? 'SOM') as SupplierReturnDetail['paymentType'],
      returnDate: String(payload.returnDate ?? ''),
      totalAmount: String(payload.totalAmount ?? '0'),
      createdAt: String(payload.createdAt ?? ''),
      warehouseName: String(payload.warehouseName ?? ''),
      exchangeRate: payload.exchangeRate == null ? undefined : String(payload.exchangeRate),
      notes: payload.notes == null ? undefined : String(payload.notes),
      confirmedAt: payload.confirmedAt == null ? undefined : String(payload.confirmedAt),
      confirmedBy: payload.confirmedBy == null ? undefined : String(payload.confirmedBy),
      lines: Array.isArray(payload.lines)
        ? payload.lines.map((line) => ({
            id: Number((line as Record<string, unknown>).id ?? 0),
            bookVariantId:
              (line as Record<string, unknown>).bookVariantId == null
                ? undefined
                : Number((line as Record<string, unknown>).bookVariantId),
            productName: String((line as Record<string, unknown>).productName ?? ''),
            unit:
              (line as Record<string, unknown>).unit == null
                ? undefined
                : String((line as Record<string, unknown>).unit),
            quantity: String((line as Record<string, unknown>).quantity ?? '0'),
            price: String((line as Record<string, unknown>).price ?? '0'),
            lineTotal: String((line as Record<string, unknown>).lineTotal ?? '0'),
          }))
        : [],
    };
  }
  return null;
}

export async function deleteSupplierReturn(
  id: number,
): Promise<{ success: boolean; message?: string }> {
  if (!id || id <= 0) return { success: false, message: 'Noto‘g‘ri hujjat ID' };
  const requestUrl = `/supplier-returns/${id}`;
  const urls = [`${gatewayApiBase()}${requestUrl}`, `${supplierApiBase()}${requestUrl}`];
  for (const url of urls) {
    const response = await fetch(url, { method: 'DELETE', credentials: 'include' }).catch(
      () => null,
    );
    if (!response) continue;
    if (response.ok) return { success: true };
    const payload = (await response.json().catch(() => null)) as {
      message?: string | string[];
    } | null;
    const message = Array.isArray(payload?.message)
      ? payload.message.join(', ')
      : payload?.message;
    if (response.status === 404 || response.status === 503) continue;
    return {
      success: false,
      message: message || "Tovar qaytarishni o'chirishda xatolik yuz berdi",
    };
  }
  return {
    success: false,
    message: "Tovar qaytarishni o'chirishda xatolik yuz berdi",
  };
}
