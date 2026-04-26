export type SalaryCycleRow = {
  id: number;
  employeeId: number;
  year: number;
  month: number;
  baseSalary: number;
  advancePaidTotal: number;
  salaryPaidTotal: number;
  remainingAmount: number;
};

export type SalaryCycleDbRow = {
  id: number | string;
  employeeId: number | string;
  year: number | string;
  month: number | string;
  baseSalary: string | number;
  advancePaidTotal: string | number;
  salaryPaidTotal: string | number;
  remainingAmount: string | number;
};

export function toMoney(value: number): number {
  const numeric = Number(value ?? 0);
  if (!Number.isFinite(numeric) || numeric < 0) return 0;
  return Number(numeric.toFixed(2));
}

export function toMoneyFromUnknown(value: unknown): number {
  const numeric = Number(value ?? 0);
  if (!Number.isFinite(numeric)) return 0;
  return Number(numeric.toFixed(2));
}

export function normalizeString(value?: string): string | null {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}

export function getFirstNumericId(rows: unknown): number {
  if (!Array.isArray(rows) || rows.length === 0) return 0;
  const typedRows = rows as unknown[];
  const first = typedRows[0];
  if (!first || typeof first !== 'object' || Array.isArray(first)) return 0;
  const id = (first as { id?: unknown }).id;
  const numeric = Number(id ?? 0);
  if (!Number.isFinite(numeric) || numeric <= 0) return 0;
  return Math.trunc(numeric);
}

export function normalizePaymentType(
  value: unknown,
): 'som' | 'dollar' | 'otkazma' {
  const normalized =
    typeof value === 'string'
      ? value.trim().toLowerCase()
      : typeof value === 'number'
        ? String(value).trim().toLowerCase()
        : '';
  if (normalized === 'dollar') return 'dollar';
  if (normalized === 'otkazma') return 'otkazma';
  return 'som';
}

export function normalizeEntryType(value: unknown): 'advance' | 'salary' {
  const normalized =
    typeof value === 'string'
      ? value.trim().toLowerCase()
      : typeof value === 'number'
        ? String(value).trim().toLowerCase()
        : '';
  if (normalized === 'salary') return 'salary';
  return 'advance';
}

export function toRowArray<T>(value: unknown): T[] {
  if (!Array.isArray(value)) return [];
  return value as T[];
}

export function mapCycleRow(row: SalaryCycleDbRow | undefined): SalaryCycleRow {
  if (!row) {
    throw new Error('Salary cycle row is empty');
  }
  return {
    id: Number(row.id),
    employeeId: Number(row.employeeId),
    year: Number(row.year),
    month: Number(row.month),
    baseSalary: toMoneyFromUnknown(row.baseSalary),
    advancePaidTotal: toMoneyFromUnknown(row.advancePaidTotal),
    salaryPaidTotal: toMoneyFromUnknown(row.salaryPaidTotal),
    remainingAmount: toMoneyFromUnknown(row.remainingAmount),
  };
}
