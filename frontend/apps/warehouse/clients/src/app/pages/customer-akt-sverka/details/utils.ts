import type { ClientFinancialTransactionItem } from '../../../services/clients.api';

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

export function buildOperationLabel(item: ClientFinancialTransactionItem) {
  const referenceTypeLabels: Record<string, string> = {
    purchase_receipt: 'Tovar kirimi',
    sale: 'Mahsulotlar savdosi',
    client_payment: "Xaridor to'lovi",
    supplier_payment: "Taminotchiga to'lov",
    supplier_return: 'Taminotchiga tovar qaytarish',
    supplier_discount: 'Taminotchidan chegirma olish',
    customer_refund: "Xaridor qo'shimcha qarzi",
    sale_return: 'Savdo qaytaruvi',
  };
  const typeLabels: Record<string, string> = {
    KIRIM: 'Tovar kirimi',
    PURCHASE: 'Tovar kirimi',
    SALE: 'Mahsulotlar savdosi',
    CLIENT_PAYMENT: "Xaridor to'lovi",
    CUSTOMER_PAYMENT: "Xaridor to'lovi",
    SUPPLIER_PAYMENT: "Taminotchiga to'lov",
    SUPPLIER_RETURN: 'Taminotchiga tovar qaytarish',
    SUPPLIER_DISCOUNT: 'Taminotchidan chegirma olish',
    SALE_RETURN: 'Savdo qaytaruvi',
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
  item: ClientFinancialTransactionItem,
) {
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

export function escapeHtml(value: string) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
