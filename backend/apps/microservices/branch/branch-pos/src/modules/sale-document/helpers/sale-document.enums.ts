export const SALE_DOCUMENT_STATUSES = [
  'draft',
  'archived',
  'confirmed',
  'cancelled',
  'returned_partial',
  'returned_full',
] as const;
export const SALE_TYPES = [
  'retail_cash',
  'staff',
  'customer_registered',
  'supplier_wholesale',
] as const;
export const SALE_PARTY_TYPES = ['none', 'employee', 'customer', 'supplier'] as const;
export const SALE_DOCUMENT_CURRENCIES = ['UZS', 'USD'] as const;
export const SALE_RECEIPT_MODES = ['check', 'no_check'] as const;
export const SALE_PAYMENT_CHANNELS = ['cash', 'terminal'] as const;
export const SALE_WALLET_CURRENCIES = ['UZS', 'USD'] as const;
export const SALE_PRICE_TIERS = ['retail', 'sale', 'wholesale', 'manual'] as const;
export const SALE_PAYMENT_LINE_METHODS = [
  'CASH_UZS',
  'CASH_USD',
  'CARD',
  'TRANSFER',
  'DEBT_BOOK',
] as const;
export const SALE_PAYMENT_LINE_CURRENCIES = ['UZS', 'USD', 'CARD'] as const;

export type SaleDocumentStatus = (typeof SALE_DOCUMENT_STATUSES)[number];
export type SaleType = (typeof SALE_TYPES)[number];
export type SalePartyType = (typeof SALE_PARTY_TYPES)[number];
export type SaleDocumentCurrency = (typeof SALE_DOCUMENT_CURRENCIES)[number];
export type SaleReceiptMode = (typeof SALE_RECEIPT_MODES)[number];
export type SalePaymentChannel = (typeof SALE_PAYMENT_CHANNELS)[number];
export type SaleWalletCurrency = (typeof SALE_WALLET_CURRENCIES)[number];
export type SalePriceTier = (typeof SALE_PRICE_TIERS)[number];
export type SalePaymentLineMethod = (typeof SALE_PAYMENT_LINE_METHODS)[number];
export type SalePaymentLineCurrency = (typeof SALE_PAYMENT_LINE_CURRENCIES)[number];
