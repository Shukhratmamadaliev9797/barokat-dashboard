import { formatUzsInput, parseMoneyInputByCurrency } from '@frontend-nx2/ui';

export function parseRate(raw: string): number {
  return parseMoneyInputByCurrency(raw);
}

export function formatRateInput(raw: string): string {
  return formatUzsInput(raw, 6);
}

export function formatRateDate(value?: string) {
  if (!value) return '-';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';

  return date.toLocaleString('uz-UZ');
}

export function formatRate(value: number) {
  if (!Number.isFinite(value)) return '-';

  return value.toLocaleString('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  });
}
