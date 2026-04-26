import { readJson, toArray, toNumber, toObject } from './suppliers.api.shared';
import type {
  AnyRecord,
  SupplierFinancialTransactionItem,
  SupplierPaymentListItem,
  SupplierPaymentPayload,
  SupplierPaymentResponse,
  SupplierPaymentUpdatePayload,
} from './suppliers.api.types';

export async function createSupplierPayment(
  apiBase: string,
  supplierId: number,
  payload: SupplierPaymentPayload,
): Promise<{ success: boolean; data?: SupplierPaymentResponse; message?: string }> {
  const response = await fetch(`${apiBase}/suppliers/${supplierId}/payments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  const data = await readJson(response);
  if (!response.ok) {
    const message =
      data && typeof data === 'object' && 'message' in data
        ? String(data.message)
        : "To'lovni saqlashda xatolik yuz berdi";
    return { success: false, message };
  }

  return { success: true, data: toObject<SupplierPaymentResponse>(data) ?? undefined };
}

export async function updateSupplierPayment(
  apiBase: string,
  paymentId: number,
  payload: SupplierPaymentUpdatePayload,
): Promise<{ success: boolean; data?: SupplierPaymentResponse; message?: string }> {
  const response = await fetch(`${apiBase}/suppliers/payments/${paymentId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  const data = await readJson(response);
  if (!response.ok) {
    const message =
      data && typeof data === 'object' && 'message' in data
        ? String(data.message)
        : "To'lovni tahrirlashda xatolik yuz berdi";
    return { success: false, message };
  }

  return { success: true, data: toObject<SupplierPaymentResponse>(data) ?? undefined };
}

export async function deleteSupplierPayment(
  apiBase: string,
  paymentId: number,
): Promise<{ success: boolean; message?: string }> {
  const response = await fetch(`${apiBase}/suppliers/payments/${paymentId}`, {
    method: 'DELETE',
    credentials: 'include',
  }).catch(() => null);

  if (!response) return { success: false, message: "To'lovni o'chirishda xatolik yuz berdi" };
  if (response.ok) return { success: true };

  const data = await readJson(response);
  const message =
    data && typeof data === 'object' && 'message' in data
      ? String(data.message)
      : "To'lovni o'chirishda xatolik yuz berdi";
  return { success: false, message };
}

export async function fetchSupplierFinancialTransactions(
  apiBase: string,
  query: {
    financialAccountId: number;
    currency?: 'UZS' | 'USD' | 'CARD';
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
  },
): Promise<SupplierFinancialTransactionItem[]> {
  const params = new URLSearchParams({
    financialAccountId: String(query.financialAccountId),
    page: String(query.page ?? 1),
    limit: String(query.limit ?? 200),
  });
  if (query.currency) params.set('currency', query.currency);
  if (query.dateFrom) params.set('dateFrom', query.dateFrom);
  if (query.dateTo) params.set('dateTo', query.dateTo);

  const response = await fetch(`${apiBase}/financial-transactions?${params.toString()}`, {
    credentials: 'include',
  });
  if (!response.ok) return [];

  const payload = await readJson(response);
  return toArray<AnyRecord>((payload as AnyRecord)?.results ?? payload).map((row) => ({
    id: toNumber(row.id),
    financialAccountId: toNumber(row.financialAccountId),
    type: String(row.type ?? ''),
    direction: String(row.direction ?? 'DEBIT') === 'CREDIT' ? 'CREDIT' : 'DEBIT',
    amount: toNumber(row.amount),
    currency: String(row.currency ?? 'UZS') as 'UZS' | 'USD' | 'CARD',
    exchangeRate: toNumber(row.exchangeRate) || 1,
    amountInUzs: toNumber(row.amountInUzs),
    paymentMethod: row.paymentMethod ? String(row.paymentMethod) : null,
    referenceId: row.referenceId ? toNumber(row.referenceId) : null,
    referenceType: row.referenceType ? String(row.referenceType) : null,
    branchId: row.branchId ? toNumber(row.branchId) : null,
    transactionDate: String(row.transactionDate ?? ''),
    notes: row.notes ? String(row.notes) : null,
    createdAt: String(row.createdAt ?? ''),
    updatedAt: String(row.updatedAt ?? ''),
  }));
}

export async function fetchSupplierPayments(
  apiBase: string,
  query?: {
    page?: number;
    limit?: number;
    supplierId?: number;
    direction?: 'DEBIT' | 'CREDIT';
  },
): Promise<SupplierPaymentListItem[]> {
  const params = new URLSearchParams({
    page: String(query?.page ?? 1),
    limit: String(query?.limit ?? 200),
  });
  if (query?.supplierId && query.supplierId > 0) {
    params.set('supplierId', String(query.supplierId));
  }
  if (query?.direction) {
    params.set('direction', query.direction);
  }

  const response = await fetch(`${apiBase}/suppliers/ledger/payments?${params.toString()}`, {
    credentials: 'include',
  });
  if (!response.ok) return [];

  const payload = await readJson(response);
  const rows = toArray<AnyRecord>((payload as AnyRecord)?.results ?? payload).map((row) => ({
    id: toNumber(row.id),
    documentNumber: row.documentNumber ? String(row.documentNumber) : null,
    supplierId: toNumber(row.supplierId ?? row.referenceId),
    direction: String(row.direction ?? 'CREDIT') === 'DEBIT' ? 'DEBIT' : 'CREDIT',
    amount: toNumber(row.amount),
    currency: String(row.currency ?? 'UZS') as 'UZS' | 'USD' | 'CARD',
    paymentMethod: row.paymentMethod ? String(row.paymentMethod) : null,
    referenceType: row.referenceType ? String(row.referenceType) : null,
    transactionDate: String(row.transactionDate ?? ''),
    notes: row.notes ? String(row.notes) : null,
    createdAt: String(row.createdAt ?? ''),
  }));

  return rows.filter((row) => {
    if (query?.supplierId && row.supplierId !== query.supplierId) return false;
    if (query?.direction && row.direction !== query.direction) return false;
    return true;
  });
}
