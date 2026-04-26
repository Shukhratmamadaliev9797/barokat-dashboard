import type { SaleDocumentListItem } from '../types';

export function extractErrorMessage(value: unknown): string {
  if (!value) return 'Noma`lum xatolik';
  if (typeof value === 'string') return value;
  if (typeof value === 'object') {
    const maybe = value as { message?: unknown; error?: unknown };
    if (typeof maybe.message === 'string') return maybe.message;
    if (Array.isArray(maybe.message) && maybe.message.length > 0) {
      return String(maybe.message[0]);
    }
    if (typeof maybe.error === 'string') return maybe.error;
  }
  return 'Noma`lum xatolik';
}

export function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatAmount(amount: number, currency: string): string {
  return `${new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)} ${currency}`;
}

export function resolveDisplayName(row: SaleDocumentListItem, keys: string[]): string {
  const source = row as unknown as Record<string, unknown>;
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '-';
}

export function resolveSaleId(row: SaleDocumentListItem): string {
  const raw = String(row.documentNumber ?? '').trim();
  if (raw) return raw;
  return `SAL-${row.id}`;
}
