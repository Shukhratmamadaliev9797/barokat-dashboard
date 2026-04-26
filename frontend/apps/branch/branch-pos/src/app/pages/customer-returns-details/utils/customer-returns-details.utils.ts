import type { SaleDocumentLine, SaleDocumentStatus } from '../types';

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

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return '-';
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
  }).format(Number(amount ?? 0))} ${currency}`;
}

export function resolveFromRecord(source: unknown, keys: string[]): string {
  if (!source || typeof source !== 'object') return '-';
  const record = source as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '-';
}

export function statusLabel(status: SaleDocumentStatus): string {
  if (status === 'returned_full') return "To'liq qaytarilgan";
  if (status === 'returned_partial') return 'Qisman qaytarilgan';
  return status;
}

export function priceTierLabel(value: SaleDocumentLine['priceTier']): string {
  if (value === 'wholesale') return 'Ulgurji';
  if (value === 'retail' || value === 'sale') return 'Chakana';
  return '-';
}
