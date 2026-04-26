export function formatCustomerTurnoverMoney(value: number) {
  const rounded = Math.round(Number(value ?? 0));
  return `${new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(rounded)} UZS`;
}

export function toYmdLocal(value: Date): string {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
