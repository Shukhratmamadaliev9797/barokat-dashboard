import type { CashFlowItem } from '../types/cash-flow.types';

export function formatDateTime(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('uz-UZ');
}

export function formatAmount(value: string) {
  const amount = Number(value ?? 0);
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
}

export function paymentMethodLabel(value: CashFlowItem['lines'][number]['paymentMethod']) {
  if (value === 'CASH_UZS') return "Naqd (so'm)";
  if (value === 'CASH_USD') return 'Naqd (dollar)';
  if (value === 'CARD') return 'Karta';
  return value;
}

export function resolveUsdRate(item: CashFlowItem, fallbackRate: number | null): string {
  const snapshot = Number(item.usdRateSnapshot ?? 0);
  if (Number.isFinite(snapshot) && snapshot > 0) {
    return new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    }).format(snapshot);
  }

  const usdLine = (item.lines ?? []).find((line) => line.currency === 'USD');
  const rate = Number(usdLine?.exchangeRate ?? fallbackRate ?? 0);
  if (!Number.isFinite(rate) || rate <= 0) return '-';
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(rate);
}

export function readFallbackUsdRate(): number | null {
  if (typeof window === 'undefined') return null;
  const raw =
    window.localStorage.getItem('exchange_rate_usd_uzs') ??
    window.localStorage.getItem('suppliers_incoming_usd_rate') ??
    '';
  const parsed = Number(String(raw).replace(',', '.'));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}
