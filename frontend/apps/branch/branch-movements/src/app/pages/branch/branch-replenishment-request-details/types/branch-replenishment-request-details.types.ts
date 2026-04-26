export type ReplenishmentRequestLineResponse = {
  id: number;
  requestId: number;
  bookVariantId: number;
  requestedQuantity: number;
  approvedQuantity?: number | null;
  fulfilledQuantity?: number | null;
  transferUnitPrice?: number | null;
  branchSaleUnitPrice?: number | null;
};

export type ReplenishmentRequestResponse = {
  id: number;
  requestNumber: string;
  branchId: number;
  sourceWarehouseId: number;
  status: 'submitted' | 'approved' | 'rejected' | 'fulfilled' | 'delivered' | 'cancelled';
  requestedAt: string;
  requestedByUserId?: string | null;
  notes?: string | null;
  lines: ReplenishmentRequestLineResponse[];
};

export type VariantSnapshot = {
  title: string;
  wholesalePrice: number;
  salePrice: number;
  retailPrice: number;
};

export type BranchDetail = {
  id: number;
  name: string;
};

export type BookVariantResponse = {
  id: number;
  bookId?: number;
  code?: string;
  title?: string;
  productName?: string | null;
  wholesalePrice?: string | number | null;
  salePrice?: string | number | null;
  retailPrice?: string | number | null;
};

export type BookDetail = {
  id: number;
  title?: string;
  productName?: string | null;
};

export type SearchVariantItem = {
  id: number;
  title: string;
  productName?: string | null;
  wholesalePrice?: string | number | null;
  salePrice?: string | number | null;
  retailPrice?: string | number | null;
};

export type RequestLineTableRow = {
  id: number;
  product: string;
  transferPrice: number;
  salePrice: number;
  quantity: number;
  transferTotal: number;
  saleTotal: number;
};
