import type { BranchBalances, BranchPaymentRow, PaymentMethod } from '../types';

export function inputCurrencyByMethod(method: PaymentMethod) {
  return method === 'dollar' ? 'USD' : 'UZS';
}

export function formatDate(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('uz-UZ');
}

export function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(value ?? 0));
}

export function paymentMethodLabel(method: PaymentMethod) {
  if (method === 'som') return "So'm";
  if (method === 'dollar') return 'Dollar';
  return 'Karta';
}

export function paymentStatusLabel(status: BranchPaymentRow['status']) {
  return status === 'cancelled' ? 'Bekor qilingan' : 'Faol';
}

export function debtOwnerLabel(value: number, currency: 'UZS' | 'USD' | 'KARTA') {
  if (value > 0) return `Fillial qarzi (${currency})`;
  if (value < 0) return `Do'kon qarzi (${currency})`;
  return `Balans (${currency})`;
}

export function resolveCardBorderColor(value: number) {
  if (value > 0) return 'var(--color-success, #22c55e)';
  if (value < 0) return 'var(--color-danger, #ef4444)';
  return 'var(--color-slate-border)';
}

export function toBalances(rows: Array<{ currency?: string; balance?: number | string }>): BranchBalances {
  const byCurrency = new Map(
    rows.map((row) => [String(row.currency).toUpperCase(), row]),
  );
  return {
    uzs: Number(byCurrency.get('UZS')?.balance ?? 0),
    usd: Number(byCurrency.get('USD')?.balance ?? 0),
    card: Number(byCurrency.get('CARD')?.balance ?? 0),
  };
}
