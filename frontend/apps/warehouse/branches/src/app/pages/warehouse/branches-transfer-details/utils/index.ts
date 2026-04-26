export function formatCurrency(value: number): string {
  return `${new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(value ?? 0))} UZS`;
}

export function formatDateTime(value?: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function transferStatusLabel(status: string) {
  switch (status) {
    case 'transferred':
      return "O'tkazma qilingan";
    case 'delivered':
      return 'Yetkazilgan';
    case 'cancelled':
      return 'Bekor qilingan';
    default:
      return status;
  }
}
