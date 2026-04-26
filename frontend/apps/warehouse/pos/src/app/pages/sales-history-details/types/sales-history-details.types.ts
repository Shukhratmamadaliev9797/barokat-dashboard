export type SaleDocumentStatus =
  | 'draft'
  | 'archived'
  | 'confirmed'
  | 'cancelled'
  | 'returned_partial'
  | 'returned_full';

export type SaleDocumentLine = {
  id: number;
  bookVariantId: number;
  barcodeSnapshot?: string | null;
  titleSnapshot?: string | null;
  quantity: number;
  unitPrice: number;
  lineDiscount: number;
  lineTotal: number;
  priceTier?: 'retail' | 'wholesale' | 'sale' | 'manual' | string;
};

export type SaleDocumentDetails = {
  id: number;
  documentNumber: string;
  status: SaleDocumentStatus;
  partyType: string;
  partyId?: number | null;
  currency: string;
  exchangeRate: number;
  subtotal: number;
  discountTotal: number;
  grandTotal: number;
  paidTotal: number;
  debtTotal: number;
  notes?: string | null;
  lines: SaleDocumentLine[];
  createdAt: string;
  updatedAt: string;
};

export type PartyDetails = { name?: string | null; phone?: string | null };

export type ReceiptPreviewLine = {
  id: number | string;
  title: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type ReceiptCachePayload = {
  saleId?: number;
  documentNumber?: string | null;
  createdAtIso?: string;
  currency?: 'UZS' | 'USD';
  lines?: ReceiptPreviewLine[];
  grandTotal?: number;
};

export type SaleReturnLineItem = {
  id: number;
  saleDocumentLineId?: number | null;
  bookVariantId: number;
  quantity: number;
  refundTotal: number;
};

export type SaleReturnListItem = {
  id: number;
  saleDocumentId: number;
  status: string;
  refundTotal?: number;
  lines?: SaleReturnLineItem[];
};

export type SaleReturnListResponse = {
  results: SaleReturnListItem[];
  totalPages: number;
};

export type SaleBreakdownLine = {
  id: number;
  bookVariantId: number;
  titleSnapshot?: string | null;
  priceTier?: 'retail' | 'wholesale' | 'sale' | 'manual' | string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};
