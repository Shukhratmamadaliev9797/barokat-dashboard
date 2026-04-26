export type SupplierOption = {
  id: number;
  name: string;
  phone: string | null;
  address: string | null;
};

export type IncomingOption = {
  id: number;
  documentNumber: string;
  receivedAt: string;
};

export type IncomingLine = {
  id: string;
  bookVariantId?: number;
  title: string;
  unit: string;
  quantity: number;
  oldPrice: number;
  totalAmount: number;
};

export type SupplierDiscountListItem = {
  id: number;
  documentNumber: string;
  supplierId: number;
  supplierName: string;
  purchaseReceiptId: number;
  purchaseReceiptNumber: string;
  discountDate: string;
  oldTotalAmount: number;
  newTotalAmount: number;
  discountAmount: number;
  status: string;
};

export type SupplierDiscountDetail = SupplierDiscountListItem & {
  warehouseName: string;
  purchaseCurrency: string;
  exchangeRate?: string;
  discountPercent: string;
  notes?: string;
  confirmedAt?: string;
  confirmedBy?: string;
  lines: Array<{
    id: number;
    bookVariantId?: number;
    productName: string;
    unit?: string;
    quantity: string;
    oldPrice: string;
    newPrice: string;
    oldLineTotal: string;
    newLineTotal: string;
  }>;
};

export type SupplierDiscountCreatePayload = {
  supplierId: number;
  purchaseReceiptId: number;
  discountPercent: number;
  warehouseName?: string;
  discountDate?: string;
  notes?: string;
  lines: Array<{
    bookVariantId?: number;
    productName: string;
    unit?: string;
    quantity: number;
    oldPrice: number;
    newPrice: number;
  }>;
};
