import type { CustomerPaymentItem } from '../../../services/clients.api';

export function formatCustomerPaymentDateTime(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('ru-RU');
}

export function formatCustomerPaymentAmount(
  value: string,
  paymentType: CustomerPaymentItem['paymentType'],
) {
  const raw = Number(value ?? 0);
  const currency =
    paymentType === 'DOLLAR' ? 'USD' : paymentType === 'KARTA' ? 'CARD' : 'UZS';
  const fractionDigits = currency === 'USD' ? 2 : 0;
  const formatted = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(Number.isFinite(raw) ? raw : 0);
  return `${formatted} ${currency}`;
}

