export type IncomingListItem = {
  id: number;
  supplierId?: number;
  documentNumber: string;
  supplierName?: string;
  supplierPhone?: string | null;
  lineCount: number;
  totalQuantity?: number | string;
  totalAmount: string;
  purchaseCurrency?: 'UZS' | 'USD';
  status: 'draft' | 'confirmed' | 'cancelled';
  createdAt: string;
};
