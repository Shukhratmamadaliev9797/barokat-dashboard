export function normalizeCurrency(input: string): string {
  return String(input ?? '')
    .trim()
    .toUpperCase();
}

export function round4(value: number): number {
  return Number(value.toFixed(4));
}

export function fixed4(value: number): string {
  return round4(value).toFixed(4);
}

export function toIso(value: string | Date): string {
  return value instanceof Date
    ? value.toISOString()
    : new Date(value).toISOString();
}
