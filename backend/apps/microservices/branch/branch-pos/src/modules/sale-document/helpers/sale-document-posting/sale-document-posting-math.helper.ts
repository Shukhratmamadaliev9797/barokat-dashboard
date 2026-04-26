export function round2(value: number): number {
  return Number(value.toFixed(2));
}

export function round4(value: number): number {
  return Number(value.toFixed(4));
}

export function fixed2(value: number): string {
  return round2(value).toFixed(2);
}

export function fixed4(value: number): string {
  return round4(value).toFixed(4);
}

export function toMoney(value: unknown): number {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n)) return 0;
  return round2(n);
}

export function toInt(value: unknown): number {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n)) return 0;
  return Math.trunc(n);
}

export function toPositiveOrDefault(value: unknown, fallback: number): number {
  const n = Number(value ?? fallback);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return round4(n);
}

export function normalizeLedgerSupportedCurrency(currency: unknown): 'UZS' | 'USD' | 'CARD' {
  const value = normalizeUpperCurrency(currency);
  if (value === 'USD') return 'USD';
  if (value === 'CARD') return 'CARD';
  return 'UZS';
}

export function normalizeInventoryMovementCurrency(currency: unknown): 'UZS' | 'USD' {
  return normalizeUpperCurrency(currency) === 'USD' ? 'USD' : 'UZS';
}

export function convertAmountByCurrency(
  amount: number,
  sourceCurrency: 'UZS' | 'USD',
  targetCurrency: 'UZS' | 'USD',
  exchangeRate: number,
): number {
  if (amount <= 0) return 0;
  if (sourceCurrency === targetCurrency) return round2(amount);
  if (sourceCurrency === 'UZS' && targetCurrency === 'USD') {
    return round2(amount / Math.max(exchangeRate, 1));
  }
  return round2(amount * Math.max(exchangeRate, 1));
}

function normalizeUpperCurrency(currency: unknown): string {
  if (typeof currency === 'string') return currency.toUpperCase();
  if (typeof currency === 'number' || typeof currency === 'boolean') {
    return String(currency).toUpperCase();
  }
  return '';
}
