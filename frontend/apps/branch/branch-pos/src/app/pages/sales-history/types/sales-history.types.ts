export type SaleDocumentStatus =
  | 'draft'
  | 'archived'
  | 'confirmed'
  | 'cancelled'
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
  lineCount: number;
  createdAt: string;
  updatedAt: string;
  sellerName?: string | null;
  sellerFullName?: string | null;
  customerName?: string | null;
  customerFullName?: string | null;
  partyName?: string | null;
};

export type SaleDocumentListResponse = {
  count: number;
  results: SaleDocumentListItem[];
  totalPages: number;
  page: number;
  limit: number;
};

export const STATUS_FILTERS: Array<{ value: '' | SaleDocumentStatus; label: string }> = [
  { value: '', label: 'Barchasi' },
  { value: 'confirmed', label: 'Tasdiqlangan' },
  { value: 'draft', label: 'Qoralama' },
  { value: 'archived', label: 'Arxiv' },
  { value: 'cancelled', label: 'Bekor qilingan' },
  { value: 'returned_partial', label: 'Qisman qaytgan' },
  { value: 'returned_full', label: "To'liq qaytgan" },
];
