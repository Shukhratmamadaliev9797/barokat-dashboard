export type SaleDocumentStatus =
  | 'draft'
  | 'archived'
  | 'confirmed'
  | 'cancelled'
  | 'returned_partial'
  | 'returned_full';

export type ReturnStatusFilter = '' | 'returned_partial' | 'returned_full';

export type SaleDocumentListItem = {
  id: number;
  documentNumber: string;
  status: SaleDocumentStatus;
  currency: string;
  grandTotal: number;
  createdAt: string;
  customerName?: string | null;
  customerFullName?: string | null;
  partyName?: string | null;
  warehouseName?: string | null;
  warehouse?: string | null;
  sellerName?: string | null;
  sellerFullName?: string | null;
  seller?: string | null;
  createdByName?: string | null;
};

export type SaleDocumentListResponse = {
  count: number;
  results: SaleDocumentListItem[];
  totalPages: number;
  page: number;
  limit: number;
};

export const RETURN_STATUS_FILTERS: Array<{
  value: ReturnStatusFilter;
  label: string;
}> = [
  { value: '', label: 'Barchasi' },
  { value: 'returned_partial', label: 'Qisman qaytarilgan' },
  { value: 'returned_full', label: "To'liq qaytarilgan" },
];
