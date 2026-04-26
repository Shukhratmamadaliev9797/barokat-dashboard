import type { BranchItem } from '../../../../services/branches.api';
import type { BranchBalanceCurrency } from '../types';

export function formatDate(value?: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ', {
    maximumFractionDigits: 2,
  }).format(Number(value ?? 0));
}

export function normalizeCurrency(value: unknown): BranchBalanceCurrency {
  const normalized = String(value ?? '').trim().toUpperCase();
  if (normalized === 'USD') return 'USD';
  if (normalized === 'CARD' || normalized === 'KARTA') return 'CARD';
  return 'UZS';
}

export function getFullAddress(branch: BranchItem | null) {
  if (!branch) return '-';
  return [
    branch.addressLine1,
    branch.city,
    branch.region,
    branch.postalCode,
    branch.countryCode,
  ]
    .filter(Boolean)
    .join(', ');
}

export function getCurrencyLabel(currency: BranchBalanceCurrency) {
  if (currency === 'UZS') return "So'm";
  if (currency === 'USD') return 'Dollar';
  return 'Karta';
}
