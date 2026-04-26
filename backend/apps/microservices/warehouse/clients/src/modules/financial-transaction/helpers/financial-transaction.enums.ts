export const TRANSACTION_TYPES = [
  'KIRIM',
  'SUPPLIER_PAYMENT',
  'CUSTOMER_PAYMENT',
  'SALE',
  'ADJUSTMENT',
] as const;
export const TRANSACTION_DIRS = ['DEBIT', 'CREDIT'] as const;
export const SUPPORTED_CURRENCIES = ['UZS', 'USD', 'CARD'] as const;
export const PAYMENT_METHODS = [
  'CASH_UZS',
  'CASH_USD',
  'CARD',
  'TRANSFER',
] as const;
export const REFERENCE_TYPES = [
  'purchase_receipt',
  'supplier_payment',
  'sale',
  'sale_return',
  'customer_refund',
  'customer_payment',
] as const;

export type FinancialTransactionType = (typeof TRANSACTION_TYPES)[number];
export type FinancialTransactionDirection = (typeof TRANSACTION_DIRS)[number];
export type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number];
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];
export type ReferenceType = (typeof REFERENCE_TYPES)[number];
