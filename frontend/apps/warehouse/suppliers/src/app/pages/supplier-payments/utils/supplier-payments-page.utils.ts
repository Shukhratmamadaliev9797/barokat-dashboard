import type {
  SupplierItem,
  SupplierPaymentListItem,
} from '../../suppliers/services/suppliers.api';

export function formatSupplierPaymentDate(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('uz-UZ');
}

export function formatSupplierPaymentAmount(
  value: number,
  currency: 'UZS' | 'USD' | 'CARD',
) {
  const symbol =
    currency === 'USD' ? 'USD' : currency === 'CARD' ? 'CARD' : 'UZS';
  const fractionDigits = currency === 'USD' ? 2 : 0;
  const formatted = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(Number(value ?? 0));
  return `${formatted} ${symbol}`;
}

export function supplierPaymentTypeValue(row: SupplierPaymentListItem) {
  if (row.currency === 'USD') return 'dollar';
  if (row.currency === 'CARD') return 'karta';
  return 'som';
}

export function supplierPaymentTypeLabel(row: SupplierPaymentListItem) {
  if (supplierPaymentTypeValue(row) === 'dollar') return 'Dollar';
  if (supplierPaymentTypeValue(row) === 'karta') return 'Karta';
  return "So'm";
}

export function supplierPaymentStatusLabel(_row: SupplierPaymentListItem) {
  return 'Faol';
}

export function resolveSupplierDebt(
  row: SupplierPaymentListItem,
  suppliersById: Map<number, SupplierItem>,
) {
  const supplier = suppliersById.get(row.supplierId);
  if (!supplier) return 0;
  if (row.currency === 'USD') return Number(supplier.balances.usd ?? 0);
  if (row.currency === 'CARD') return Number(supplier.balances.card ?? 0);
  return Number(supplier.balances.uzs ?? 0);
}
