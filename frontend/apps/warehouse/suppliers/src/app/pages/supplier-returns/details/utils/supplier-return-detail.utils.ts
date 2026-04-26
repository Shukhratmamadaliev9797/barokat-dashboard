import type { SupplierReturnDetail } from '../../services/supplier-returns.api';

export function formatSupplierReturnDetailMoney(value: number) {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatSupplierReturnDetailDate(value?: string) {
  if (!value) return '-';
  return new Date(value).toLocaleString('uz-UZ');
}

export function resolveSupplierReturnStatusMeta(status: SupplierReturnDetail['status']) {
  if (status === 'confirmed') return { label: 'Tasdiqlangan' };
  return { label: 'Tasdiqlangan' };
}

export function supplierReturnPaymentTypeLabel(
  paymentType: SupplierReturnDetail['paymentType'],
) {
  if (paymentType === 'SOM') return "So'm";
  if (paymentType === 'DOLLAR') return 'Dollar';
  return 'Karta';
}

export function formatSupplierReturnLineQuantity(value: string, unit?: string) {
  const quantity = Number(value ?? 0);
  if (!Number.isFinite(quantity)) return `0 ${unit ?? ''}`.trim();
  const isIntegerLike = Math.abs(quantity - Math.round(quantity)) < 0.0001;
  const normalized = quantity.toLocaleString('ru-RU', {
    minimumFractionDigits: isIntegerLike ? 0 : 3,
    maximumFractionDigits: isIntegerLike ? 0 : 3,
  });
  return `${normalized} ${unit ?? ''}`.trim();
}
