import type {
  CreateCustomerRefundPayload,
  CustomerRefundItem,
  UpdateCustomerRefundPayload,
} from './clients.api.types';
import {
  AnyClientRecord,
  clientApiCandidates,
  extractRows,
  readJson,
  toObject,
} from './clients.api.shared';
import { CUSTOMER_REFUND_PATH } from '@frontend-nx2/api';

export async function fetchCustomerRefunds(
  apiBase: string,
  query?: { page?: number; limit?: number; clientId?: number; status?: string },
  options?: { strict?: boolean },
): Promise<CustomerRefundItem[]> {
  const strict = options?.strict === true;
  let lastError: Error | null = null;
  const params = new URLSearchParams();
  params.set('page', String(query?.page ?? 1));
  params.set('limit', String(query?.limit ?? 100));
  if (query?.clientId) params.set('clientId', String(query.clientId));
  if (query?.status) params.set('status', query.status);

  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(
        `${base}${CUSTOMER_REFUND_PATH.LIST}?${params.toString()}`,
        {
          credentials: 'include',
        },
      );
      if (!response.ok) {
        if (response.status === 404) continue;
        if (strict) {
          throw new Error(`Xaridor qo'shimcha qarzlarini yuklab bo'lmadi (${response.status})`);
        }
        return [];
      }
      const payload = await readJson(response);
      const rows = extractRows<AnyClientRecord>(payload);
      return rows.map((row) => ({
        id: Number(row.id ?? 0),
        documentNumber: String(row.documentNumber ?? ''),
        clientId: Number(row.clientId ?? 0),
        clientName: row.clientName ? String(row.clientName) : null,
        paymentType: String(row.paymentType ?? 'SOM') as
          | 'SOM'
          | 'DOLLAR'
          | 'KARTA',
        refundDate: String(row.refundDate ?? ''),
        customerAmount: String(row.customerAmount ?? '0'),
        cashAmount: row.cashAmount ? String(row.cashAmount) : undefined,
        status: String(row.status ?? 'confirmed') as 'confirmed' | 'cancelled',
        notes: row.notes ? String(row.notes) : null,
        createdByUser: row.createdByUser ? String(row.createdByUser) : null,
        createdAt: String(row.createdAt ?? ''),
      }));
    } catch (error) {
      if (error instanceof Error) {
        lastError = error;
      } else {
        lastError = new Error("Xaridor qo'shimcha qarzlarini yuklab bo'lmadi");
      }
      continue;
    }
  }
  if (strict) {
    throw (lastError ?? new Error("Xaridor qo'shimcha qarzlarini yuklab bo'lmadi"));
  }
  return [];
}

export async function createCustomerRefund(
  apiBase: string,
  payload: CreateCustomerRefundPayload,
): Promise<CustomerRefundItem | null> {
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}${CUSTOMER_REFUND_PATH.LIST}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        if (response.status === 404) continue;
        return null;
      }
      const row = toObject<AnyClientRecord>(await readJson(response));
      if (!row) return null;
      return {
        id: Number(row.id ?? 0),
        documentNumber: String(row.documentNumber ?? ''),
        clientId: Number(row.clientId ?? 0),
        clientName: row.clientName ? String(row.clientName) : null,
        paymentType: String(row.paymentType ?? 'SOM') as
          | 'SOM'
          | 'DOLLAR'
          | 'KARTA',
        refundDate: String(row.refundDate ?? ''),
        customerAmount: String(row.customerAmount ?? '0'),
        cashAmount: row.cashAmount ? String(row.cashAmount) : undefined,
        status: String(row.status ?? 'confirmed') as 'confirmed' | 'cancelled',
        notes: row.notes ? String(row.notes) : null,
        createdByUser: row.createdByUser ? String(row.createdByUser) : null,
        createdAt: String(row.createdAt ?? ''),
      };
    } catch {
      continue;
    }
  }
  return null;
}

export async function updateCustomerRefund(
  apiBase: string,
  id: number,
  payload: UpdateCustomerRefundPayload,
): Promise<CustomerRefundItem | null> {
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}${CUSTOMER_REFUND_PATH.DETAIL(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        if (response.status === 404) continue;
        return null;
      }
      const row = toObject<AnyClientRecord>(await readJson(response));
      if (!row) return null;
      return {
        id: Number(row.id ?? 0),
        documentNumber: String(row.documentNumber ?? ''),
        clientId: Number(row.clientId ?? 0),
        clientName: row.clientName ? String(row.clientName) : null,
        paymentType: String(row.paymentType ?? 'SOM') as
          | 'SOM'
          | 'DOLLAR'
          | 'KARTA',
        refundDate: String(row.refundDate ?? ''),
        customerAmount: String(row.customerAmount ?? '0'),
        cashAmount: row.cashAmount ? String(row.cashAmount) : undefined,
        status: String(row.status ?? 'confirmed') as 'confirmed' | 'cancelled',
        notes: row.notes ? String(row.notes) : null,
        createdByUser: row.createdByUser ? String(row.createdByUser) : null,
        createdAt: String(row.createdAt ?? ''),
      };
    } catch {
      continue;
    }
  }
  return null;
}

export async function deleteCustomerRefund(
  apiBase: string,
  id: number,
): Promise<{ success: boolean; message?: string }> {
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}${CUSTOMER_REFUND_PATH.DETAIL(id)}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (response.ok) return { success: true };
      if (response.status === 404) continue;
      const payload = await readJson(response);
      const message =
        payload && typeof payload === 'object' && 'message' in payload
          ? String((payload as Record<string, unknown>).message)
          : "Qayta to'lovni o'chirib bo'lmadi";
      return { success: false, message };
    } catch {
      continue;
    }
  }
  return { success: false, message: "Qayta to'lovni o'chirib bo'lmadi" };
}
