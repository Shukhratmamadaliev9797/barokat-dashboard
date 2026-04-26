export function formatMoney(value: number) {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDate(value?: string) {
  if (!value) return '-';
  return new Date(value).toLocaleString('uz-UZ');
}

function formatUnitLabel(unit: string) {
  const normalized = unit.trim().toLowerCase();
  if (normalized === 'kg') return 'kg';
  if (normalized === 'qadoq') return 'qadoq';
  if (normalized === 'shtuk' || normalized === 'dona') return 'dona';
  return unit || 'dona';
}

export function formatQuantity(quantity: number, unit: string) {
  return `${quantity.toLocaleString('ru-RU', {
    minimumFractionDigits: Number.isInteger(quantity) ? 0 : 3,
    maximumFractionDigits: Number.isInteger(quantity) ? 0 : 3,
  })} ${formatUnitLabel(unit)}`;
}

export function resolveErrorMessage(error: unknown, fallback: string) {
  if (error instanceof Error && error.message.trim()) return error.message;
  return fallback;
}
