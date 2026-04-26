export type InventoryBatchFifoRow = {
  id: number | string;
  quantity: number | string;
  costPrice: number | string;
};

export type InventoryMovementRow = {
  id: number | string;
  bookVariantId: number | string;
  sourceLineId: number | string | null;
  batchId: number | string | null;
  quantity: number | string;
  unitCost: number | string | null;
  currency: string | null;
  exchangeRate: number | string | null;
  amountInUzs: number | string | null;
};
