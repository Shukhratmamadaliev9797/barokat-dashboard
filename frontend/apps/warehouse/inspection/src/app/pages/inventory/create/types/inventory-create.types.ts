export type BookVariantSearchItem = {
  id: number;
  code: string;
  title: string;
  productName?: string | null;
  barcode?: string | null;
  unit?: string | null;
  currentStock: number;
  incomingCount: number;
  incomingPrice?: number | null;
  wholesalePrice?: number | null;
  salePrice?: number | null;
  retailPrice?: number | null;
};

export type DraftLine = {
  localId: number;
  bookVariantId?: number;
  search: string;
  code: string;
  title: string;
  lotNumber: string;
  unit: string;
  systemQuantity: number;
  incomingCount: number;
  countedQuantity: number;
  differenceQuantity: number;
  unitCost: string;
  differenceAmount: string;
};

export type InventoryTableTotals = {
  systemQuantity: number;
  incomingCount: number;
  countedQuantity: number;
  diffQuantity: number;
  qadoq: number;
  kg: number;
  dona: number;
  stockAmount: number;
  positiveDiffQty: number;
  negativeDiffQty: number;
  positiveDiffAmount: number;
  negativeDiffAmount: number;
  avgIncomingPrice: number;
};

export type InventorySummary = {
  system: number;
  counted: number;
  diff: number;
};
