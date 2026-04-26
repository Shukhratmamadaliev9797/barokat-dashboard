import type { OnlineOrderRow, OrderLine } from './types';

export function createNewOrderTemplate(): OnlineOrderRow {
  return {
    id: 0,
    documentNumber: '',
    createdAt: '',
    customer: '',
    phone: '',
    address: '',
    region: '',
    district: '',
    status: 'yangi',
    warehouse: '',
    operator: '',
    paymentType: '',
    orderType: '',
    onlineAmount: 0,
    deliveryAmount: 0,
    totalAmount: 0,
    discountAmount: 0,
    paidAmount: 0,
    exchangeRate: 0,
    comment: '',
    items: [],
  };
}

export function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString('uz-UZ', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatMoney(value: number) {
  if (!Number.isFinite(value)) return '0';
  return value.toLocaleString('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function lineTotal(line: OrderLine) {
  return line.quantity * line.salePrice;
}
