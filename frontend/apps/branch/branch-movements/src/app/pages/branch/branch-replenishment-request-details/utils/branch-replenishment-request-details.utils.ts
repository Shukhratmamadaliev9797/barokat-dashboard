import type { ReplenishmentRequestResponse } from '../types';

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;

  const data = (payload as { data?: unknown }).data;
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return data as T;
  }

  return payload as T;
}

export function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];

  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];

    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }

  return [];
}

export function toNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;

  if (typeof value === 'string') {
    const parsed = Number(value.replace(/,/g, '').trim());
    if (Number.isFinite(parsed)) return parsed;
  }

  return 0;
}

export function formatMoney(value: unknown) {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(toNumber(value));
}

export function formatDateTime(value?: string) {
  if (!value) return '-';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatRequestStatus(status: ReplenishmentRequestResponse['status']) {
  const map: Record<ReplenishmentRequestResponse['status'], string> = {
    submitted: "So'rov qilingan",
    approved: 'Tasdiqlangan',
    rejected: 'Bekor qilingan',
    fulfilled: 'Qabul qilingan',
    delivered: 'Qabul qilingan',
    cancelled: 'Bekor qilingan',
  };

  return map[status] ?? status;
}
