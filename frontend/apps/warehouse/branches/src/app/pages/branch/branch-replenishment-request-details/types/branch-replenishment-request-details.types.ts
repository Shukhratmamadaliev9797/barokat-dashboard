export type ReplenishmentRequestLineResponse = {
  id: number;
  requestId: number;
  bookVariantId: number;
  requestedQuantity: number;
  approvedQuantity?: number | null;
  fulfilledQuantity?: number | null;
};

export type ReplenishmentRequestResponse = {
  id: number;
  requestNumber: string;
  branchId: number;
  sourceWarehouseId: number;
  status: 'submitted' | 'approved' | 'rejected' | 'delivered' | 'cancelled';
  requestedAt: string;
  notes?: string | null;
  lines: ReplenishmentRequestLineResponse[];
};

export type VariantSnapshot = { title: string; unitPrice: number };
export type BranchDetail = { id: number; name: string };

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

export type BookDetail = { id: number; title?: string; productName?: string | null };

export type SearchVariantItem = {
  id: number;
  title: string;
  productName?: string | null;
  wholesalePrice?: string | number | null;
  salePrice?: string | number | null;
  retailPrice?: string | number | null;
};

