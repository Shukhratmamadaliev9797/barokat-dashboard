import type { SaleDocumentStatus } from '../types';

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
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function toDateInputValue(value: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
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
