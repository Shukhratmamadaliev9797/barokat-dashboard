import type { ReceiptDetail } from '../types';

export async function readError(
  response: Response,
  fallback: string,
): Promise<string> {
  const payload = (await response.json().catch(() => null)) as {
    message?: string | string[];
    error?: string;
  } | null;
  if (Array.isArray(payload?.message)) return payload.message.join(', ');
  if (typeof payload?.message === 'string' && payload.message.trim()) {
    return payload.message.trim();
  }
  if (typeof payload?.error === 'string' && payload.error.trim()) {
    return payload.error.trim();
  }
  return fallback;
}

export function toAmount(value: string | number | null | undefined): number {
  const parsed = Number(
    String(value ?? '0')
      .replace(/\s/g, '')
      .replace(',', '.'),
  );
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatAmountByCurrency(
  value: string | number | null | undefined,
  currency: 'UZS' | 'USD',
): string {
  const amount = Math.max(0, toAmount(value));
  if (currency === 'UZS') {
    return `${Math.round(amount).toLocaleString('ru-RU')} UZS`;
  }
  const fixed = amount.toFixed(2);
  const [intPart = '0', decPart = '00'] = fixed.split('.');
  return `${Number(intPart).toLocaleString('ru-RU')}.${decPart} USD`;
}

export function formatDateTime(value?: string | null): string {
  if (!value) return '-';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return '-';
  return parsed.toLocaleString('uz-UZ');
}

export function formatRoundedPercent(value: number): string {
  if (!Number.isFinite(value)) return '-';
  return `${Math.round(value)}%`;
}

export function formatPercentFromString(value?: string): string {
  const parsed = Number(value ?? '');
  if (!Number.isFinite(parsed)) return '-';
  return `${Math.round(parsed)}%`;
}

export function statusLabel(status: ReceiptDetail['status']): string {
  if (status === 'confirmed') return 'Tasdiqlangan';
  if (status === 'cancelled') return 'Bekor qilingan';
  return 'Qoralama';
}

export function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (
    payload &&
    typeof payload === 'object' &&
    Array.isArray((payload as { data?: unknown }).data)
  ) {
    return (payload as { data: T[] }).data;
  }
  return [];
}

