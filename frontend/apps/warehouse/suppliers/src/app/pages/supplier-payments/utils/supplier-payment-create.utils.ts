type PaymentType = 'som' | 'dollar' | 'karta';

export const SUPPLIER_PAYMENT_TYPE_MAP = {
  som: { currency: 'UZS', paymentMethod: 'CASH_UZS' },
  dollar: { currency: 'USD', paymentMethod: 'CASH_USD' },
  karta: { currency: 'CARD', paymentMethod: 'CARD' },
} as const;

export function resolveSupplierPaymentType(type: PaymentType) {
  return SUPPLIER_PAYMENT_TYPE_MAP[type] ?? SUPPLIER_PAYMENT_TYPE_MAP.som;
}
