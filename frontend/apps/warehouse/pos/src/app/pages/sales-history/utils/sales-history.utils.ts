import type { SaleDocumentListItem } from '../types/sales-history.types';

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
  const formatted = new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${formatted} ${currency}`;
}

export function formatQuantity(value: number): string {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function resolveDisplayName(
  row: SaleDocumentListItem,
  keys: string[],
): string {
  const source = row as unknown as Record<string, unknown>;
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '-';
}

export function resolveCustomerName(row: SaleDocumentListItem): string {
  if (row.partyType === 'none') return '-';
  return resolveDisplayName(row, [
    'customerName',
    'customerFullName',
    'clientName',
    'partyName',
  ]);
}

export function normalizeForSearch(value: string): string {
  return value.toLocaleLowerCase('uz-UZ').replace(/[\s./,:;-]+/g, '').trim();
}

export function toLocalDateInputValue(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
