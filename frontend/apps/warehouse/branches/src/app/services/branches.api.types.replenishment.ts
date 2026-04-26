export type BranchRequestStatus =
  | 'submitted'
  | 'approved'
  | 'rejected'
  | 'delivered'
  | 'fulfilled'
  | 'cancelled';

export type BranchReplenishmentOriginType =
  | 'branch_request'
  | 'warehouse_direct_sale';

export type BranchWarehouseTransferStatus =
  | 'transferred'
  | 'delivered'
  | 'cancelled';

export type BranchWarehouseTransferLineItem = {
  id: number;
  transferId: number;
  bookVariantId: number;
  quantity: number;
  incomingUnitPrice?: number | null;
  branchSalePrice?: number | null;
  branchRetailPrice?: number | null;
  lineTotalIncoming?: number | null;
};

export type BranchWarehouseTransferItem = {
  id: number;
  transferNumber: string;
  branchId: number;
  sourceWarehouseId: number;
  status: BranchWarehouseTransferStatus;
  createdByUserId: string;
  createdAtWorkflow: string;
  notes?: string | null;
  totalIncomingAmount: number;
  createdAt?: string;
  updatedAt?: string;
  lines?: BranchWarehouseTransferLineItem[];
};

export type BranchReplenishmentRequestLineItem = {
  id: number;
  requestId: number;
  bookVariantId: number;
  requestedQuantity: number;
  approvedQuantity?: number | null;
  fulfilledQuantity?: number | null;
  warehouseUnitCost?: number | null;
  transferUnitPrice?: number | null;
  transferProfitPerUnit?: number | null;
  transferProfitTotal?: number | null;
};

export type BranchReplenishmentRequestItem = {
  id: number;
  requestNumber: string;
  branchId: number;
  sourceWarehouseId: number;
  status: BranchRequestStatus;
  originType?: BranchReplenishmentOriginType;
  requestedByUserId: string;
  requestedByBranchUserId?: string | null;
  createdByWarehouseUserId?: string | null;
  requestedAt: string;
  approvedAt?: string | null;
  fulfilledAt?: string | null;
  notes?: string | null;
  lines?: BranchReplenishmentRequestLineItem[];
};

export type BranchReplenishmentRequestDetails =
  BranchReplenishmentRequestItem & {
    approvedByUserId?: string | null;
    approvedAt?: string | null;
    fulfilledAt?: string | null;
    createdAt?: string;
    updatedAt?: string;
    lines: BranchReplenishmentRequestLineItem[];
  };

