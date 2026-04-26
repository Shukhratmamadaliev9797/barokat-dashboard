import type {
  BranchAktSverkaRowCells,
  BranchFinancialTransaction,
} from '../types';

export function gatewayApiCandidates() {
  return Array.from(
    new Set(
      [
        import.meta.env.VITE_GATEWAY_API_URL,
        import.meta.env.VITE_ROOT_API_URL,
        'http://localhost:9000/api',
      ]
        .map((value) => String(value ?? '').trim().replace(/\/$/, ''))
        .filter(Boolean),
    ),
  );
}

export function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    if (data && typeof data === 'object') {
      const nestedResults = (data as { results?: unknown }).results;
      if (Array.isArray(nestedResults)) return nestedResults as T[];
    }
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
    const rows = (payload as { rows?: unknown }).rows;
    if (Array.isArray(rows)) return rows as T[];
    const items = (payload as { items?: unknown }).items;
    if (Array.isArray(items)) return items as T[];
  }
  return [];
}

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = (payload as { data?: unknown }).data;
  if (data && typeof data === 'object' && !Array.isArray(data)) return data as T;
  return payload as T;
}

export function formatDateTime(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('ru-RU');
}

export function formatMoney(value: number, currency: 'UZS' | 'USD') {
  const fractionDigits = currency === 'USD' ? 2 : 0;
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(Number(value ?? 0));
}

export function toYmdLocal(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatBalanceLabel(value: number, currency: 'UZS' | 'USD') {
  const normalized = Number.isFinite(value) ? value : 0;
  const abs = Math.abs(normalized);
  if (normalized > 0) return `Fillial qarzi: ${formatMoney(abs, currency)} ${currency}`;
  if (normalized < 0) return `Fillial haqqi: ${formatMoney(abs, currency)} ${currency}`;
  return `Hisob yopiq: 0 ${currency}`;
}

export function getRowCells(item: BranchFinancialTransaction): BranchAktSverkaRowCells {
  const isDebit = String(item.direction).toUpperCase() === 'DEBIT';
  const isCredit = String(item.direction).toUpperCase() === 'CREDIT';
  const currency = String(item.currency ?? 'UZS').toUpperCase();
  return {
    usdDebit: currency === 'USD' && isDebit ? item.amount : null,
    usdCredit: currency === 'USD' && isCredit ? item.amount : null,
    uzsDebit: currency !== 'USD' && isDebit ? item.amount : null,
    uzsCredit: currency !== 'USD' && isCredit ? item.amount : null,
  };
}
