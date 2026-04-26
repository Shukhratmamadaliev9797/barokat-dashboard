export function formatMoney(value: number) {
  return new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 2 }).format(
    value || 0,
  );
}
