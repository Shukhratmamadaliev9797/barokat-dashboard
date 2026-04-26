import type { WorkerFinancialTransaction } from '../types';

export function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    'http://localhost:9000/api'
  )
    .toString()
    .trim()
    .replace(/\/$/, '');
}

export function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
  }
  return [];
}

export function toYmdLocal(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDateTime(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('ru-RU');
}

export function formatMoney(value: number, currency: 'UZS' | 'USD') {
  const fractionDigits = currency === 'USD' ? 2 : 0;
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(Number(value ?? 0));
}

export function formatBalanceLabel(value: number, currency: 'UZS' | 'USD') {
  const normalized = Number.isFinite(value) ? value : 0;
  const abs = Math.abs(normalized);
  if (normalized > 0) return `Hodim qarzi: ${formatMoney(abs, currency)} ${currency}`;
  if (normalized < 0) return `Hodim haqqi: ${formatMoney(abs, currency)} ${currency}`;
  return `Hisob yopiq: 0 ${currency}`;
}

export function buildOperationLabel(item: WorkerFinancialTransaction) {
  const byRef: Record<string, string> = {
    employee_advance: "Hodimga avans to'lovi",
    employee_salary_payment: "Hodimga oylik to'lovi",
    salary_payment: "Hodimga oylik to'lovi",
    sale: 'Savdo',
  };
  const byType: Record<string, string> = {
    ADJUSTMENT: 'Tuzatish',
    SALE: 'Savdo',
  };

  const normalizedType = String(item.type ?? '').toUpperCase();
  const noteText = String(item.notes ?? '').toLowerCase();
  if (noteText.startsWith('oylik hisoblash')) return 'Oylik hisoblash';

  const label =
    (item.referenceType && byRef[item.referenceType]) ||
    byType[normalizedType] ||
    item.referenceType ||
    item.type ||
    'Operatsiya';
  const ref = item.referenceId ? ` #${item.referenceId}` : '';
  return `${label}${ref}`;
}

export function getLedgerCellValues(item: WorkerFinancialTransaction) {
  const normalizedCurrency = String(item.currency ?? '').toUpperCase();
  const isUsd = normalizedCurrency === 'USD';
  const isDebit = String(item.direction ?? '').toUpperCase() === 'DEBIT';
  const isCredit = String(item.direction ?? '').toUpperCase() === 'CREDIT';

  return {
    usdDebit: isUsd && isDebit ? item.amount : null,
    usdCredit: isUsd && isCredit ? item.amount : null,
    uzsDebit: !isUsd && isDebit ? item.amount : null,
    uzsCredit: !isUsd && isCredit ? item.amount : null,
  };
}

export function resolveOperationRoute(item: WorkerFinancialTransaction) {
  const referenceId = Number(item.referenceId ?? 0);
  const refType = String(item.referenceType ?? '').toLowerCase();

  if (refType === 'sale' && referenceId > 0) {
    return `/pos/sales-history/${referenceId}`;
  }
  if (refType === 'employee_advance') {
    return '/workers/advance-payment';
  }
  if (refType === 'employee_salary_payment' || refType === 'salary_payment') {
    return '/workers/worker-payments';
  }
  return null;
}

