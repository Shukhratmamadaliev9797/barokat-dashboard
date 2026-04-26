import type {
  ClientBalanceResponse,
  ClientFinancialTransactionItem,
  ClientReconciliationResponse,
} from './clients.api.types';
import {
  AnyClientRecord,
  clientApiCandidates,
  extractRows,
  readJson,
  toObject,
} from './clients.api.shared';

export async function fetchClientReconciliation(
  apiBase: string,
  clientId: number,
  query: { dateFrom?: string; dateTo?: string },
): Promise<ClientReconciliationResponse | null> {
  const params = new URLSearchParams();
  if (query.dateFrom) params.set('dateFrom', query.dateFrom);
  if (query.dateTo) params.set('dateTo', query.dateTo);
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(
        `${base}/clients/${clientId}/akt-sverka${params.size ? `?${params.toString()}` : ''}`,
        { credentials: 'include' },
      );
      if (!response.ok) {
        if (response.status === 404) continue;
        return null;
      }
      return toObject<ClientReconciliationResponse>(await readJson(response));
    } catch {
      continue;
    }
  }
  return null;
}

export async function fetchClientBalance(
  apiBase: string,
  clientId: number,
): Promise<ClientBalanceResponse | null> {
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}/clients/${clientId}/balance`, {
        credentials: 'include',
      });
      if (!response.ok) {
        if (response.status === 404) continue;
        return null;
      }
      return toObject<ClientBalanceResponse>(await readJson(response));
    } catch {
      continue;
    }
  }
  return null;
}

export async function fetchClientFinancialTransactions(
  apiBase: string,
  query: {
    financialAccountId: number;
    currency?: 'UZS' | 'USD' | 'CARD';
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
  },
): Promise<ClientFinancialTransactionItem[]> {
  const params = new URLSearchParams({
    financialAccountId: String(query.financialAccountId),
    page: String(query.page ?? 1),
    limit: String(query.limit ?? 200),
  });
  if (query.currency) params.set('currency', query.currency);
  if (query.dateFrom) params.set('dateFrom', query.dateFrom);
  if (query.dateTo) params.set('dateTo', query.dateTo);

  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(
        `${base}/financial-transactions?${params.toString()}`,
        {
          credentials: 'include',
        },
      );
      if (!response.ok) {
        if (response.status === 404) continue;
        return [];
      }
      const payload = await readJson(response);
      return extractRows<AnyClientRecord>(payload).map((row) => ({
        id: Number(row.id ?? 0),
        financialAccountId: Number(row.financialAccountId ?? 0),
        type: String(row.type ?? ''),
        direction:
          String(row.direction ?? 'DEBIT') === 'CREDIT' ? 'CREDIT' : 'DEBIT',
        amount: Number(row.amount ?? 0),
        currency: String(row.currency ?? 'UZS') as 'UZS' | 'USD' | 'CARD',
        exchangeRate: Number(row.exchangeRate ?? 1),
        amountInUzs: Number(row.amountInUzs ?? 0),
        paymentMethod: row.paymentMethod ? String(row.paymentMethod) : null,
        referenceId: row.referenceId ? Number(row.referenceId) : null,
        referenceType: row.referenceType ? String(row.referenceType) : null,
        branchId: row.branchId ? Number(row.branchId) : null,
        transactionDate: String(row.transactionDate ?? ''),
        notes: row.notes ? String(row.notes) : null,
        createdAt: String(row.createdAt ?? ''),
        updatedAt: String(row.updatedAt ?? ''),
      }));
    } catch {
      continue;
    }
  }
  return [];
}
