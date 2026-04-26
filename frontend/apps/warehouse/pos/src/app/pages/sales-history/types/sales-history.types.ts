export type SaleDocumentStatus =
  | 'draft'
  | 'archived'
  | 'confirmed'
  | 'cancelled'
  | 'returned_partial'
  | 'returned_full';

export type SalesHistoryStatusFilter =
  | ''
  | 'confirmed'
  | 'returned_partial'
  | 'returned_full';

export type SaleDocumentListItem = {
  id: number;
  documentNumber: string;
  status: SaleDocumentStatus;
  saleType: string;
  partyType: string;
  partyId?: number | null;
  currency: string;
  sellerId?: number | null;
  grandTotal: number;
  paidTotal: number;
  debtTotal: number;
  totalQuantity?: number | null;
  lineCount: number;
  createdAt: string;
  updatedAt: string;
  sellerName?: string | null;
  sellerFullName?: string | null;
  createdByName?: string | null;
  customerName?: string | null;
  customerFullName?: string | null;
  clientName?: string | null;
  partyName?: string | null;
};

export type SaleDocumentListResponse = {
  count: number;
  results: SaleDocumentListItem[];
  totalPages: number;
  page: number;
  limit: number;
};

export const SALES_STATUS_OPTIONS = [
  { value: '', label: 'Barchasi' },
  { value: 'confirmed', label: 'Tasdiqlangan' },
  { value: 'returned_partial', label: 'Qisman qaytarilgan' },
  { value: 'returned_full', label: "To'liq qaytarilgan" },
];
