export function normalizeDateRange(
  dateFrom?: string,
  dateTo?: string,
): [Date | undefined, Date | undefined] {
  let fromDate = parseYmdBoundary(dateFrom, 'start');
  let toDate = parseYmdBoundary(dateTo, 'end');
  if (fromDate && toDate && fromDate > toDate) {
    const tmp = fromDate;
    fromDate = toDate;
    toDate = tmp;
  }
  return [fromDate, toDate];
}

export function isPgErrorCode(error: unknown, code: string): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: string }).code === code
  );
}

export function round2(value: number): number {
  return Number(value.toFixed(2));
}

export function toMoney(value: unknown): number {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return 0;
  return round2(num);
}

export function toInt(value: unknown): number {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return 0;
  return Math.trunc(num);
}

export function toStringValue(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
}

export function toNullableStringValue(value: unknown): string | null {
  const normalized = toStringValue(value);
  return normalized === '' ? null : normalized;
}

function parseYmdBoundary(
  ymd: string | undefined,
  boundary: 'start' | 'end',
): Date | undefined {
  if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return undefined;
  const [y, m, d] = ymd.split('-').map(Number);
  if (boundary === 'start') return new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0));
  return new Date(Date.UTC(y, m - 1, d, 23, 59, 59, 999));
}
