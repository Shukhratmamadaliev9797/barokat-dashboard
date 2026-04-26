export type UserBranchAssignment = {
  id: number;
  userId: number;
  branchId: number;
  isPrimary: boolean;
};

export type BookVariantSearchItem = {
  id: number;
  bookId?: number;
  code: string;
  title: string;
  productName?: string | null;
  variantText?: string;
  barcode?: string | null;
  unit?: string | null;
  marking?: string | null;
  currentStock?: number;
  wholesalePrice?: string | number | null;
  salePrice?: string | number | null;
  retailPrice?: string | number | null;
  itemType: 'book' | 'product';
};

export type BookVariantDetail = {
  id: number;
  bookId?: number;
  code?: string | null;
  barcode?: string | null;
  pageCount?: number | null;
  coverType?: string | null;
  writtenLanguageId?: number | null;
  contentLanguageId?: number | null;
  itemType?: 'book' | 'product' | null;
  authorId?: number | null;
  publisherId?: number | null;
  categoryId?: number | null;
  wholesalePrice?: string | number | null;
  retailPrice?: string | number | null;
  salePrice?: string | number | null;
  imageUrl?: string | null;
  imageUrls?: string[] | null;
};

export type BookDetail = {
  id: number;
  title?: string;
  productName?: string | null;
  description?: string | null;
  itemType?: 'book' | 'product' | null;
  marking?: string | null;
};
export type NamedItem = { id: number; name?: string };

export type VariantIndexItem = {
  id: number;
  bookId?: number;
  authorId?: number | null;
  publisherId?: number | null;
  categoryId?: number | null;
};

export type VariantMeta = {
  productName: string;
  authorName: string;
  publisherName: string;
  categoryName: string;
  writtenLanguageName: string;
  contentLanguageName: string;
  code: string;
  barcode: string;
  coverType: string;
  pageCount: string;
  description: string;
  itemType: 'book' | 'product';
};

export type ReplenishmentRequestLineResponse = {
  id: number;
  requestId: number;
  bookVariantId: number;
  requestedQuantity: number;
  approvedQuantity?: number | null;
  fulfilledQuantity?: number | null;
  branchSaleUnitPrice?: number | null;
};

export type ReplenishmentRequestResponse = {
  id: number;
  requestNumber: string;
  branchId: number;
  sourceWarehouseId: number;
  status: 'submitted' | 'approved' | 'rejected' | 'fulfilled' | 'delivered' | 'cancelled';
  requestedAt: string;
  notes?: string | null;
  lines: ReplenishmentRequestLineResponse[];
};

export type BranchDetail = { id: number; name: string };

export type DraftLine = {
  bookVariantId: number;
  title: string;
  unitPrice: number;
  branchSaleUnitPrice: number;
  requestedQuantity: number;
  availableStock: number;
};

export type VariantSnapshot = { title: string; unitPrice: number };

export type RequestListTabKey = 'submitted' | 'approved' | 'fulfilled' | 'cancelled';

export const REQUEST_LIST_TABS: Array<{ key: RequestListTabKey; label: string }> = [
  { key: 'submitted', label: "So'rovlar" },
  { key: 'approved', label: 'Tasdiqlangan' },
  { key: 'fulfilled', label: 'Qabul qilingan' },
  { key: 'cancelled', label: 'Bekor qilingan' },
];
