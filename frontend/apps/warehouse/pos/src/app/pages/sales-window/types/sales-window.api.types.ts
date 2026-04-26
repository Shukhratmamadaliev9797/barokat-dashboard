export type AuthMeResponse = {
  user?: {
    id?: number | string;
    username?: string | null;
    name?: string | null;
    surname?: string | null;
  } | null;
};

export type CreateSaleDocumentPayload = {
  saleType:
    | 'retail_cash'
    | 'customer_registered'
    | 'supplier_wholesale'
    | 'staff';
  partyType: 'none' | 'customer' | 'supplier' | 'employee';
  partyId?: number;
  currency: 'UZS' | 'USD';
  sellerId?: number;
  receiptMode?: 'check' | 'no_check';
  paymentChannel?: 'cash' | 'terminal';
  walletCurrency?: 'UZS' | 'USD';
  notes?: string;
  dueDate?: string;
  lines: Array<{
    bookVariantId: number;
    barcodeSnapshot?: string;
    titleSnapshot?: string;
    quantity: number;
    unitPrice: number;
    lineDiscount: number;
    priceTier: 'retail' | 'sale' | 'wholesale' | 'manual';
  }>;
  payments?: Array<{
    method: 'CASH_UZS' | 'CASH_USD' | 'CARD' | 'TRANSFER' | 'DEBT_BOOK';
    currency: 'UZS' | 'USD' | 'CARD';
    amount: number;
    exchangeRate?: number;
  }>;
};

export type SaleDocumentPartyType = 'none' | 'customer' | 'supplier' | 'employee';

export type SaleDocumentResponse = {
  id: number;
  documentNumber: string;
  status: string;
  partyType?: SaleDocumentPartyType;
  partyId?: number | null;
  currency?: 'UZS' | 'USD' | string;
  exchangeRate?: number;
  dueDate?: string | null;
  notes?: string | null;
  grandTotal: number;
  receiptMode?: 'check' | 'no_check' | null;
  paymentChannel?: 'cash' | 'terminal' | null;
  lines?: Array<{
    id?: number;
    bookVariantId: number;
    barcodeSnapshot?: string | null;
    titleSnapshot?: string | null;
    quantity: number;
    unitPrice: number;
    lineTotal?: number;
    lineDiscount?: number;
    isReturned?: boolean;
    returnedQuantity?: number;
    priceTier?: 'retail' | 'sale' | 'wholesale' | 'manual';
  }>;
};

export type CreateSaleReturnPayload = {
  saleDocumentId: number;
  mode: 'linked';
  partyType: SaleDocumentPartyType;
  partyId?: number;
  currency: 'UZS' | 'USD';
  exchangeRate?: number;
  refundMethod?: 'DEBT_BOOK';
  reason?: string;
  lines: Array<{
    saleDocumentLineId: number;
    bookVariantId: number;
    quantity: number;
    refundPrice: number;
    restockMode: 'to_stock';
  }>;
};

export type SaleReturnResponse = {
  id: number;
  documentNumber: string;
  status: string;
};

export type ReturnSourceSale = {
  id: number;
  documentNumber: string;
  partyType: SaleDocumentPartyType;
  partyId?: number;
  currency: 'UZS' | 'USD';
  exchangeRate?: number;
};

export type SaleDocumentListItemResponse = {
  id: number;
  documentNumber: string;
  status: string;
  partyType?: SaleDocumentPartyType;
  partyId?: number | null;
  sellerId?: number | null;
  currency?: 'UZS' | 'USD' | string;
  grandTotal?: number;
  lineCount?: number;
  createdAt?: string;
  lines?: Array<{
    titleSnapshot?: string | null;
    quantity?: number | string | null;
    unitPrice?: number | string | null;
    lineDiscount?: number | string | null;
    lineTotal?: number | string | null;
  }>;
};

export type SaleDocumentListResponse = {
  count?: number;
  results?: SaleDocumentListItemResponse[];
  totalPages?: number;
  page?: number;
  limit?: number;
};

export type SaleDocumentArchiveDetailsResponse = {
  lines?: Array<{
    titleSnapshot?: string | null;
    quantity?: number | string | null;
    unitPrice?: number | string | null;
    lineDiscount?: number | string | null;
    lineTotal?: number | string | null;
  }>;
};
