import type { OnlineRefundRow } from '../types/online-refunds.types';

export function formatRefundDate(value: string | null) {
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

export function formatRefundMoney(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(Math.round(value));
}

export function refundStatusLabel(value: OnlineRefundRow['refundStatus']) {
  if (value === 'paid') return "To'landi";
  if (value === 'received') return "Mahsulot qaytarib olindi";
  if (value === 'approved') return 'Tasdiqlangan';
  if (value === 'cancelled') return 'Bekor qilingan';
  return "So'rov";
}
