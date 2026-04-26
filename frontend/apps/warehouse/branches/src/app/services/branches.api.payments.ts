import type {
  BranchBalanceResponse,
  BranchPaymentItem,
  BranchPaymentType,
} from './branches.api.types';
import {
  apiBase,
  readJson,
  toArray,
  toErrorMessage,
  toObject,
} from './branches.api.shared';

export async function fetchBranchPayments(query?: {
  page?: number;
  limit?: number;
  branchId?: number;
  status?: 'active' | 'cancelled' | 'all';
}): Promise<BranchPaymentItem[]> {
  const params = new URLSearchParams({
    page: String(query?.page ?? 1),
    limit: String(query?.limit ?? 200),
  });
  if (query?.branchId) params.set('branchId', String(query.branchId));
  if (query?.status) params.set('status', query.status);

  const endpoints = [
    `${apiBase()}/branches/payments/list?${params.toString()}`,
    `${apiBase()}/branches/payments?${params.toString()}`,
  ];

  for (const endpoint of endpoints) {
    const response = await fetch(endpoint, { credentials: 'include' }).catch(
      () => null,
    );
    if (!response) continue;
    if (!response.ok) {
      if (response.status === 404) continue;
      throw new Error(
        toErrorMessage(
          await readJson(response),
          "Fillial to'lovlarini yuklab bo'lmadi",
        ),
      );
    }
    const payload = await readJson(response);
    const pageData = toObject<{ results?: BranchPaymentItem[] }>(payload);
    return pageData?.results ?? toArray<BranchPaymentItem>(payload);
  }

  throw new Error("Fillial to'lovlari endpointi topilmadi");
}

export async function createBranchPayment(payload: {
  branchId: number;
  paymentType: BranchPaymentType;
  amount: number;
  exchangeRate?: number;
  transactionDate?: string;
  notes?: string;
}): Promise<BranchPaymentItem> {
  const response = await fetch(`${apiBase()}/branches/payments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  const responsePayload = await readJson(response);
  if (!response.ok) {
    throw new Error(
      toErrorMessage(responsePayload, "Fillial to'lovini yaratib bo'lmadi"),
    );
  }
  const created = toObject<BranchPaymentItem>(responsePayload);
  if (!created) {
    throw new Error("Fillial to'lovi javobida ma'lumot topilmadi");
  }
  return created;
}

export async function updateBranchPayment(
  paymentId: number,
  payload: {
    branchId: number;
    paymentType: BranchPaymentType;
    amount: number;
    exchangeRate?: number;
    transactionDate?: string;
    notes?: string;
  },
): Promise<BranchPaymentItem> {
  const response = await fetch(`${apiBase()}/branches/payments/${paymentId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  const responsePayload = await readJson(response);
  if (!response.ok) {
    throw new Error(
      toErrorMessage(responsePayload, "To'lovni tahrirlab bo'lmadi"),
    );
  }
  const updated = toObject<BranchPaymentItem>(responsePayload);
  if (!updated) {
    throw new Error("To'lov tahriri javobida ma'lumot topilmadi");
  }
  return updated;
}

export async function fetchBranchBalance(
  branchId: number,
): Promise<BranchBalanceResponse | null> {
  const response = await fetch(`${apiBase()}/branches/${branchId}/balance`, {
    credentials: 'include',
  });
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error(
      toErrorMessage(await readJson(response), "Fillial hisobini yuklab bo'lmadi"),
    );
  }
  return toObject<BranchBalanceResponse>(await readJson(response));
}

export async function deleteBranchPayment(paymentId: number): Promise<void> {
  const response = await fetch(`${apiBase()}/branches/payments/${paymentId}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      toErrorMessage(await readJson(response), "To'lovni o'chirib bo'lmadi"),
    );
  }
}
