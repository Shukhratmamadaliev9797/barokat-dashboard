export type InventoryListRow = {
  id: number;
  code: string;
  previewImageUrl: string;
  title: string;
  author: string;
  publisher: string;
  mainCategory: string;
  subCategory: string;
  hideFromWebApp: boolean;
  batchCount: number;
  totalStock: number;
  totalIncomingAmount: number;
  latestCostPrice: number;
  latestCurrency: string;
  barcode: string;
};

export type InventoryBatchItem = {
  id: number;
  purchaseReceiptId?: number | null;
  quantity: number;
  costPrice: string;
  costPriceValue: number;
  purchaseCurrency: string;
  salePrice: string;
  wholesalePrice: string;
  retailPrice: string;
  receivedAt: string;
  supplierName: string;
  supplierTelephone: string;
  supplierAddress: string;
};

export type CreateInventoryBatchInput = {
  bookVariantId: number;
  supplierId?: number;
  quantity: number;
  purchasePrice: number;
  purchaseCurrency: 'UZS' | 'USD';
  sellingPrice: number;
  averagePrice: number;
  receivedAt: string;
};

export type UpdateVariantPricesInput = {
  id: number;
  retailPrice: number;
  averagePrice: number;
  wholesalePrice: number;
};

export type InventoryDetail = {
  id: number;
  itemType: 'book' | 'product';
  code: string;
  title: string;
  description: string;
  author: string;
  publisher: string;
  coverType: string;
  format: string;
  writtenLanguage: string;
  contentLanguage: string;
  mainCategory: string;
  subCategory: string;
  marking?: string;
  barcode: string;
  barcodeType: string;
  pageCount: string;
  imageUrls: string[];
  retailPrice: string;
  averagePrice: string;
  wholesalePrice: string;
  isNewBook: boolean;
  hideFromWebApp: boolean;
  isBestSeller: boolean;
  createdAt: string;
  batches: InventoryBatchItem[];
};

export type InventoryEditData = {
  variantId: number;
  bookId: number;
  title: string;
  description: string;
  code: string;
  author: string;
  publisher: string;
  coverType: string;
  format: string;
  writtenLanguage: string;
  contentLanguage: string;
  mainCategory: string;
  subCategory: string;
  barcode: string;
  barcodeType: string;
  pageCount: string;
  imageUrls: string[];
  warningQuantity: string;
  isNewBook: boolean;
  hideFromWebApp: boolean;
  isBestSeller: boolean;
  retailPrice: string;
  averagePrice: string;
  wholesalePrice: string;
};

export type BaseItem = { id: number; name?: string };

export type SupplierItem = {
  id: number;
  name?: string;
  telephone?: string | null;
  address?: string | null;
};

export type BookItem = {
  id: number;
  title?: string;
  description?: string | null;
  itemType?: 'book' | 'product';
  marking?: string | null;
};

export type VariantItem = {
  id: number;
  bookId: number;
  authorId?: number | null;
  publisherId?: number | null;
  categoryId?: number | null;
  subCategoryId?: number | null;
  coverType?: 'yumshoq' | 'qattiq' | 'flexible' | null;
  format?: string | null;
  writtenLanguageId?: number | null;
  contentLanguageId?: number | null;
  code: string;
  barcode?: string | null;
  barcodeType?: string | null;
  imageUrls?: string[] | null;
  imageUrl?: string | null;
  pageCount?: number | null;
  warningQuantity?: number | null;
  retailPrice?: string | null;
  averagePrice?: string | null;
  wholesalePrice?: string | null;
  price?: string | null;
  isNewBook?: boolean | null;
  hideFromWebApp?: boolean | null;
  isBestSeller?: boolean | null;
  createdAt: string;
};

export type BatchItem = {
  id: number;
  purchaseReceiptId?: number | null;
  purchase_receipt_id?: number | null;
  bookVariantId: number;
  quantity?: number;
  remainingQuantity?: number;
  purchasePrice?: string;
  costPrice?: string;
  purchaseCurrency?: string;
  sellingPrice?: string;
  salePrice?: string;
  averagePrice?: string;
  wholesalePrice?: string;
  retailPrice?: string;
  receivedAt: string;
  supplierId?: number | null;
};

export type CategoryItem = {
  id: number;
  name?: string;
  children?: CategoryItem[];
};
