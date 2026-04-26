export type ReceiptLine = {
  id: number;
  bookVariantId: number;
  lotNumber?: string;
  quantity: number;
  purchaseCurrency?: 'UZS' | 'USD';
  supplierPrice: string;
  incomingPrice: string;
  wholesalePrice: string;
  salePrice: string;
  retailPrice: string;
};

export type ReceiptDetail = {
  id: number;
  documentNumber: string;
  status: 'draft' | 'confirmed' | 'cancelled';
  supplierId?: number;
  createdAt: string;
  purchaseCurrency: 'UZS' | 'USD';
  exchangeRate?: string;
  totalExtraCost: string;
  supplierPaymentAmount?: string;
  dueDate?: string;
  notes?: string;
  confirmedBy?: string | null;
  lines: ReceiptLine[];
};

export type BookVariantLite = {
  id: number;
  bookId?: number | null;
  barcode?: string | null;
  unit?: string | null;
  currentStock?: number | string | null;
};

export type BookLite = {
  id: number;
  title?: string | null;
};

