export type SupplierOption = {
  id: number;
  name: string;
  telephone?: string | null;
  address?: string | null;
};

export type ProductSearchItem = {
  id: number;
  title: string;
  subtitle?: string;
  unit?: string;
  stock?: number;
  price?: number;
  barcode?: string;
  code?: string;
  incomingPrice?: number;
  wholesalePrice?: number;
  salePrice?: number;
  retailPrice?: number;
};

export type CreateSupplierReturnPayload = {
  supplierId: number;
  paymentType: 'SOM' | 'DOLLAR' | 'KARTA';
  warehouseName?: string;
  exchangeRate?: number;
  notes?: string;
  lines: Array<{
    bookVariantId?: number;
    productName: string;
    unit?: string;
    quantity: number;
    price: number;
  }>;
};

export type SupplierReturnListItem = {
  id: number;
  documentNumber: string;
  supplierId: number;
  status: 'confirmed';
  paymentType: 'SOM' | 'DOLLAR' | 'KARTA';
  returnDate: string;
  totalAmount: string;
  createdAt: string;
};

export type SupplierReturnDetail = SupplierReturnListItem & {
  warehouseName: string;
  exchangeRate?: string;
  notes?: string;
  confirmedAt?: string;
  confirmedBy?: string;
  lines: Array<{
    id: number;
    bookVariantId?: number;
    productName: string;
    unit?: string;
    quantity: string;
    price: string;
    lineTotal: string;
  }>;
};

export type PurchaseReceiptListItem = { id: number };
export type PurchaseReceiptDetail = { lines?: Array<{ bookVariantId?: number }> };
