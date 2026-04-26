export function formatDateValue(value: string) {
  const raw = String(value ?? '').trim();
  if (!raw) return '-';
  const normalized = raw.includes(' ') ? raw.replace(' ', 'T') : raw;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return raw;
  return date.toLocaleString('uz-UZ');
}

export function formatAmountValue(value: number) {
  const amount = Number(value ?? 0);
  if (!Number.isFinite(amount)) return '0';
  return amount.toLocaleString('ru-RU');
}

export function resolveErrorMessage(error: unknown, fallback: string) {
  if (error instanceof Error && error.message.trim()) return error.message;
  return fallback;
}
