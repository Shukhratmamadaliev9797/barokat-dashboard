export type IncomingCurrency = 'USD' | 'UZS';

export type IncomingCreateRow = {
  id: number;
  bookVariantId?: number;
  barcode: string;
  title: string;
  unit: string;
  stock: string;
  batch: string;
  quantity: string;
  supplierPrice: string;
  supplierAmount: string;
  extraPerUnit: string;
  extraAmount: string;
  incomingPrice: string;
  incomingAmount: string;
  wholesalePercent: string;
  wholesalePrice: string;
  wholesaleAmount: string;
  salePercent: string;
  salePrice: string;
  saleAmount: string;
  retailPercent: string;
  retailPrice: string;
  retailAmount: string;
  incomingPriceManual: boolean;
  wholesalePriceManual: boolean;
  salePriceManual: boolean;
  retailPriceManual: boolean;
  printLabel: boolean;
};

export type SupplierListItem = {
  id: number;
  name: string;
  phone?: string;
  address?: string;
};

export type ProductSearchItem = {
  id: number | string;
  title?: string;
  barcode?: string;
  code?: string;
  currentStock?: number;
  categoryName?: string;
  subCategoryName?: string;
  itemType?: 'book' | 'product';
  unit?: string;
  variantText?: string;
};

export type ProductSearchSelection = {
  rowId: number;
  field: 'barcode' | 'title';
};

export type IncomingHistoryEntry = {
  receivedAt?: string;
  supplierName?: string;
  quantity?: number;
  supplierPrice?: string;
  incomingPrice?: string;
  wholesalePrice?: string;
  salePrice?: string;
  retailPrice?: string;
  purchasePrice?: string;
};

export type IncomingProductDetails = {
  variantNumber?: string;
  code?: string;
  barcode?: string;
  coverType?: string;
  pageCount?: number;
  warningQuantity?: number;
  imageUrl?: string;
  createdAt?: string;
  title?: string;
  description?: string;
  itemType?: 'book' | 'product';
  marking?: string;
  unit?: string;
  productName?: string;
};

export type IncomingProductHistory = {
  count: number;
  latestReceivedAt?: string;
  latestSupplierName?: string;
  latestQuantity?: number;
  latestPurchasePrice?: string;
  entries: IncomingHistoryEntry[];
};

export type SupplierDraft = {
  name: string;
  telephone: string;
  telephone2: string;
  address: string;
  term: string;
};

