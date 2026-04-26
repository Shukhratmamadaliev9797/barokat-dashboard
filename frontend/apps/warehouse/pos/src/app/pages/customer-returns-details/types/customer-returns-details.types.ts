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

export type SaleReturnLineItem = {
  id: number;
  saleDocumentLineId?: number | null;
  bookVariantId: number;
  quantity: number;
  refundTotal: number;
};

export type SaleReturnListItem = {
  id: number;
  saleDocumentId?: number | null;
  refundTotal: number;
  status: 'draft' | 'confirmed' | 'cancelled' | string;
  lines?: SaleReturnLineItem[];
};

export type SaleReturnListResponse = {
  count: number;
  results: SaleReturnListItem[];
  totalPages: number;
  page: number;
  limit: number;
};

export type SaleBreakdownLine = {
  id: number;
  bookVariantId: number;
  titleSnapshot?: string | null;
  priceTier?: SaleDocumentLine['priceTier'];
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};
