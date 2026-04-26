import type { IncomingListItem } from '../types';

export function formatIncomingTotalPrice(
  value: string | number | null | undefined,
  currency?: 'UZS' | 'USD',
) {
  const parsed = Number(
    String(value ?? '0')
      .replace(/\s/g, '')
      .replace(',', '.'),
  );
  const amount = Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
  if (currency === 'USD') {
    const fixed = amount.toFixed(2);
    const [intPart = '0', decPart = '00'] = fixed.split('.');
    return `${Number(intPart).toLocaleString('ru-RU')}.${decPart} USD`;
  }
  return `${Math.round(amount).toLocaleString('ru-RU')} UZS`;
}

export function getIncomingStatusBadge(status: IncomingListItem['status']) {
  if (status === 'confirmed') {
    return {
      label: 'Tasdiqlangan',
      style: {
        borderColor: 'var(--color-success, #22c55e)',
        color: 'var(--color-success, #22c55e)',
        backgroundColor:
          'color-mix(in srgb, var(--color-success, #22c55e) 14%, transparent)',
      } as const,
    };
  }
  if (status === 'cancelled') {
    return {
      label: 'Bekor qilingan',
      style: {
        borderColor: 'var(--color-danger, #ef4444)',
        color: 'var(--color-danger, #ef4444)',
        backgroundColor:
          'color-mix(in srgb, var(--color-danger, #ef4444) 14%, transparent)',
      } as const,
    };
  }
  return {
    label: "Ko'rib chiqilmoqda",
    style: {
      borderColor: 'var(--color-blue, #38bdf8)',
      color: 'var(--color-blue, #38bdf8)',
      backgroundColor:
        'color-mix(in srgb, var(--color-blue, #38bdf8) 14%, transparent)',
    } as const,
  };
}
