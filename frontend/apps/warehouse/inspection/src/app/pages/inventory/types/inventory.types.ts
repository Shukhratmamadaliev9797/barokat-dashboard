export type InventoryDocumentStatus =
  | 'in_progress'
  | 'confirmed'
  | 'cancelled';

export type InventoryDocumentListItem = {
  id: number;
  documentNumber: string;
  status: InventoryDocumentStatus;
  warehouseId: number;
  countedAt: string;
  lineCount: number;
  differenceQuantityTotal: number;
  differenceAmountTotal: string;
  createdAt: string;
};

export type InventoryDocumentLine = {
  id: number;
  bookVariantId: number;
  code: string;
  title: string;
  unit?: string;
  systemQuantity: number;
  countedQuantity: number;
  differenceQuantity: number;
  unitCost: string;
  differenceAmount: string;
};

export type InventoryDocumentSummary = {
  systemQuantityTotal: number;
  countedQuantityTotal: number;
  differenceQuantityTotal: number;
  differencePlusAmount: string;
  differenceMinusAmount: string;
};

export type InventoryDocument = {
  id: number;
  documentNumber: string;
  status: InventoryDocumentStatus;
  warehouseId: number;
  countedAt: string;
  responsibleUserId?: number;
  responsibleName?: string;
  notes?: string;
  inProgressStartedAt?: string;
  snapshotTakenAt?: string;
  lastRecheckAt?: string;
  recheckRequired?: boolean;
  confirmedAt?: string;
  confirmedBy?: string;
  summary: InventoryDocumentSummary;
  lines: InventoryDocumentLine[];
  createdAt: string;
};

export type InventoryDocumentMovement = {
  id: number;
  inventoryDocumentLineId: number;
  bookVariantId: number;
  code: string;
  title: string;
  deltaQuantity: number;
  quantity: number;
  movementDirection: string;
  movementSourceType?: string;
  movementSourceId?: number;
  movedAt: string;
  note?: string;
};

export type InventoryDocumentListResponse = {
  data: InventoryDocumentListItem[];
  total: number;
  page: number;
  limit: number;
};
