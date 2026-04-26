import type {
  SupplierAktSverkaLedgerCellValues,
  SupplierFinancialTransactionItem,
} from '../types';

export function formatMoney(value: number, currency: 'UZS' | 'USD' | 'CARD') {
  const fractionDigits = currency === 'USD' ? 2 : 0;
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatDateTime(value: string) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('ru-RU');
}

export function buildOperationLabel(item: SupplierFinancialTransactionItem) {
  const normalizedDirection = String(item.direction ?? '').toUpperCase();
  const supplierPaymentLabel =
    normalizedDirection === 'DEBIT'
      ? "Ta'minotchi to'lovi"
      : "Ta'minotchiga to'lov";
  const referenceTypeLabels: Record<string, string> = {
    purchase_receipt: 'Tovar kirimi',
    sale: 'Mahsulotlar savdosi',
    supplier_payment: supplierPaymentLabel,
    supplier_return: "Ta'minotchiga tovar qaytarish",
    supplier_discount: "Ta'minotchidan chegirma olish",
    sale_return: 'Savdo qaytaruvi',
  };
  const typeLabels: Record<string, string> = {
    KIRIM: 'Tovar kirimi',
    PURCHASE: 'Tovar kirimi',
    SALE: 'Mahsulotlar savdosi',
    SUPPLIER_PAYMENT: supplierPaymentLabel,
    SUPPLIER_RETURN: "Ta'minotchiga tovar qaytarish",
    SUPPLIER_DISCOUNT: "Ta'minotchidan chegirma olish",
    ADJUSTMENT: 'Tuzatish operatsiyasi',
  };

  const label =
    (item.referenceType && referenceTypeLabels[item.referenceType]) ||
    typeLabels[item.type] ||
    item.type ||
    'Operatsiya';
  const notesMatch = item.notes?.match(/#([A-Za-z0-9-]+)/);
  const operationId = notesMatch?.[1] || String(item.referenceId ?? item.id);
  return `${label} #${operationId}`;
}

export function getLedgerCellValues(
  item: SupplierFinancialTransactionItem,
): SupplierAktSverkaLedgerCellValues {
  const normalizedCurrency = String(item.currency ?? '').toUpperCase();
  const isUsd = normalizedCurrency === 'USD';
  const isUzs = normalizedCurrency === 'UZS' || normalizedCurrency === 'CARD';
  return {
    usdDebit: isUsd && item.direction === 'DEBIT' ? item.amount : null,
    usdCredit: isUsd && item.direction === 'CREDIT' ? item.amount : null,
    uzsDebit: isUzs && item.direction === 'DEBIT' ? item.amount : null,
    uzsCredit: isUzs && item.direction === 'CREDIT' ? item.amount : null,
  };
}

export function formatBalanceLabel(
  balance: number,
  currency: 'USD' | 'UZS',
  party: 'customer' | 'supplier',
) {
  const amount = Math.abs(Number(balance ?? 0));
  const value = formatMoney(amount, currency);
  if (party === 'supplier') {
    if (balance > 0) return `Do'kon qarzi: ${value}`;
    if (balance < 0) return `Do'kon haqqi: ${value}`;
    return `Do'kon qarzi: ${value}`;
  }
  if (balance > 0) return `Xaridor qarzi: ${value}`;
  if (balance < 0) return `Xaridor haqqi: ${value}`;
  return `Xaridor qarzi: ${value}`;
}

export function toYmdLocal(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
