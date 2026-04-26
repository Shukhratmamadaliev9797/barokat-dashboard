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

export function statusTone(status: string) {
  switch (status) {
    case 'approved':
      return {
        borderColor: 'rgba(59,130,246,0.35)',
        color: 'rgb(147,197,253)',
        backgroundColor: 'rgba(59,130,246,0.12)',
      };
    case 'delivered':
    case 'fulfilled':
      return {
        borderColor: 'rgba(34,197,94,0.35)',
        color: 'rgb(134,239,172)',
        backgroundColor: 'rgba(34,197,94,0.12)',
      };
    case 'rejected':
    case 'cancelled':
      return {
        borderColor: 'rgba(239,68,68,0.35)',
        color: 'rgb(252,165,165)',
        backgroundColor: 'rgba(239,68,68,0.12)',
      };
    default:
      return {
        borderColor: 'rgba(245,158,11,0.35)',
        color: 'rgb(253,230,138)',
        backgroundColor: 'rgba(245,158,11,0.12)',
      };
  }
}

export function statusLabel(status: string) {
  switch (status) {
    case 'submitted':
      return "So'rov qilingan";
    case 'approved':
      return 'Tasdiqlangan';
    case 'delivered':
    case 'fulfilled':
      return 'Qabul qilingan';
    case 'rejected':
    case 'cancelled':
      return 'Bekor qilingan';
    default:
      return status;
  }
}
