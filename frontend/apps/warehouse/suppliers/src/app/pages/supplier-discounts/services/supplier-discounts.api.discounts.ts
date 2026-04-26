import {
  apiBase,
  parseErrorMessage,
  parseList,
  pickValue,
  toObject,
} from './supplier-discounts.api.helpers';
import type {
  SupplierDiscountCreatePayload,
  SupplierDiscountDetail,
  SupplierDiscountListItem,
} from './supplier-discounts.api.types';

export async function fetchSupplierDiscounts(
  query = '',
): Promise<SupplierDiscountListItem[]> {
  const params = new URLSearchParams({ page: '1', limit: '100' });
  const response = await fetch(`${apiBase()}/supplier-discounts?${params.toString()}`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      await parseErrorMessage(response, "Chegirmalar ro'yxatini yuklab bo'lmadi"),
    );
  }
  const list = parseList<Record<string, unknown>>(
    await response.json().catch(() => null),
  );
  const normalized = list
    .map((row) => ({
      id: Number(pickValue(row, 'id') ?? 0),
      documentNumber: String(pickValue(row, 'documentNumber', 'document_number') ?? ''),
      supplierId: Number(pickValue(row, 'supplierId', 'supplier_id') ?? 0),
      supplierName: String(pickValue(row, 'supplierName') ?? '').trim(),
      purchaseReceiptId: Number(pickValue(row, 'purchaseReceiptId', 'purchase_receipt_id') ?? 0),
      purchaseReceiptNumber: String(pickValue(row, 'purchaseReceiptNumber', 'purchase_receipt_number') ?? '').trim(),
      discountDate: String(pickValue(row, 'discountDate', 'discount_date', 'createdAt', 'created_at') ?? ''),
      oldTotalAmount: Number(pickValue(row, 'oldTotalAmount', 'old_total_amount') ?? 0),
      newTotalAmount: Number(pickValue(row, 'newTotalAmount', 'new_total_amount') ?? 0),
      discountAmount: Number(pickValue(row, 'discountAmount', 'discount_amount') ?? 0),
      status: String(pickValue(row, 'status') ?? ''),
    }))
    .filter((item) => item.id > 0);

  const q = query.trim().toLowerCase();
  if (!q) return normalized;
  return normalized.filter((item) =>
    `${item.documentNumber} ${item.supplierName} ${item.purchaseReceiptNumber} ${item.discountDate}`
      .toLowerCase()
      .includes(q),
  );
}

export async function fetchSupplierDiscountById(
  id: number,
): Promise<SupplierDiscountDetail | null> {
  if (!id || id <= 0) return null;
  const response = await fetch(`${apiBase()}/supplier-discounts/${id}`, {
    credentials: 'include',
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "Chegirma hujjatini yuklab bo'lmadi"));
  }

  const payload = toObject<Record<string, unknown>>(
    await response.json().catch(() => null),
  );
  if (!payload) return null;

  return {
    id: Number(pickValue(payload, 'id') ?? 0),
    documentNumber: String(pickValue(payload, 'documentNumber', 'document_number') ?? ''),
    supplierId: Number(pickValue(payload, 'supplierId', 'supplier_id') ?? 0),
    supplierName: String(pickValue(payload, 'supplierName', 'supplier_name') ?? ''),
    purchaseReceiptId: Number(pickValue(payload, 'purchaseReceiptId', 'purchase_receipt_id') ?? 0),
    purchaseReceiptNumber: String(pickValue(payload, 'purchaseReceiptNumber', 'purchase_receipt_number') ?? ''),
    discountDate: String(pickValue(payload, 'discountDate', 'discount_date', 'createdAt', 'created_at') ?? ''),
    oldTotalAmount: Number(pickValue(payload, 'oldTotalAmount', 'old_total_amount') ?? 0),
    newTotalAmount: Number(pickValue(payload, 'newTotalAmount', 'new_total_amount') ?? 0),
    discountAmount: Number(pickValue(payload, 'discountAmount', 'discount_amount') ?? 0),
    status: String(pickValue(payload, 'status') ?? ''),
    warehouseName: String(pickValue(payload, 'warehouseName', 'warehouse_name') ?? ''),
    purchaseCurrency: String(pickValue(payload, 'purchaseCurrency', 'purchase_currency') ?? 'UZS'),
    exchangeRate:
      pickValue(payload, 'exchangeRate', 'exchange_rate') == null
        ? undefined
        : String(pickValue(payload, 'exchangeRate', 'exchange_rate')),
    discountPercent: String(pickValue(payload, 'discountPercent', 'discount_percent') ?? '0'),
    notes: pickValue(payload, 'notes') == null ? undefined : String(pickValue(payload, 'notes')),
    confirmedAt:
      pickValue(payload, 'confirmedAt', 'confirmed_at') == null
        ? undefined
        : String(pickValue(payload, 'confirmedAt', 'confirmed_at')),
    confirmedBy:
      pickValue(payload, 'confirmedBy', 'confirmed_by') == null
        ? undefined
        : String(pickValue(payload, 'confirmedBy', 'confirmed_by')),
    lines: Array.isArray(payload.lines)
      ? payload.lines.map((line) => {
          const row = line as Record<string, unknown>;
          return {
            id: Number(pickValue(row, 'id') ?? 0),
            bookVariantId:
              pickValue(row, 'bookVariantId', 'book_variant_id') == null
                ? undefined
                : Number(pickValue(row, 'bookVariantId', 'book_variant_id')),
            productName: String(pickValue(row, 'productName', 'product_name') ?? ''),
            unit: pickValue(row, 'unit') == null ? undefined : String(pickValue(row, 'unit')),
            quantity: String(pickValue(row, 'quantity') ?? '0'),
            oldPrice: String(pickValue(row, 'oldPrice', 'old_price') ?? '0'),
            newPrice: String(pickValue(row, 'newPrice', 'new_price') ?? '0'),
            oldLineTotal: String(pickValue(row, 'oldLineTotal', 'old_line_total') ?? '0'),
            newLineTotal: String(pickValue(row, 'newLineTotal', 'new_line_total') ?? '0'),
          };
        })
      : [],
  };
}

export async function createSupplierDiscount(
  payload: SupplierDiscountCreatePayload,
): Promise<{ success: boolean; message?: string }> {
  const response = await fetch(`${apiBase()}/supplier-discounts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (response.ok) return { success: true };
  const errorPayload = (await response.json().catch(() => null)) as { message?: string | string[] } | null;
  const message = Array.isArray(errorPayload?.message)
    ? errorPayload?.message.join(', ')
    : errorPayload?.message || 'Chegirma saqlanmadi';
  return { success: false, message };
}

export async function updateSupplierDiscount(
  id: number,
  payload: SupplierDiscountCreatePayload,
): Promise<{ success: boolean; message?: string }> {
  const response = await fetch(`${apiBase()}/supplier-discounts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (response.ok) return { success: true };
  const errorPayload = (await response.json().catch(() => null)) as { message?: string | string[] } | null;
  const message = Array.isArray(errorPayload?.message)
    ? errorPayload?.message.join(', ')
    : errorPayload?.message || 'Chegirma yangilanmadi';
  return { success: false, message };
}

export async function deleteSupplierDiscount(
  id: number,
): Promise<{ success: boolean; message?: string }> {
  const response = await fetch(`${apiBase()}/supplier-discounts/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (response.ok) return { success: true };
  const errorPayload = (await response.json().catch(() => null)) as { message?: string | string[] } | null;
  const message = Array.isArray(errorPayload?.message)
    ? errorPayload?.message.join(', ')
    : errorPayload?.message || "Chegirmani o'chirib bo'lmadi";
  return { success: false, message };
}
