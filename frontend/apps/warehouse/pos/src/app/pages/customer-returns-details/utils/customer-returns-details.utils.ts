import type {
  SaleDocumentLine,
  SaleDocumentStatus,
} from '../types/customer-returns-details.types';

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
  const formatted = new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount ?? 0));
  return `${formatted} ${currency}`;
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

function isNumericOnly(value: string): boolean {
  return /^[0-9]+$/.test(value.trim());
}

export function resolveSellerName(source: unknown): string {
  const raw = resolveFromRecord(source, [
    'sellerName',
    'sellerFullName',
    'createdByName',
    'confirmedBy',
    'seller',
    'employeeName',
  ]);
  if (!raw || raw === '-' || isNumericOnly(raw)) return '-';
  return raw;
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
