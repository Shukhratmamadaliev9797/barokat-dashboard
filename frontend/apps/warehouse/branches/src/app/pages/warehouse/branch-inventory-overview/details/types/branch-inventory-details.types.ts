export type BranchInfo = {
  id: number;
  name: string;
};

export type BranchInventoryItem = {
  id: number;
  branchId: number;
  bookVariantId: number;
  inventoryType?: 'sale' | 'transfer' | string;
  onHandQuantity: number;
  reservedQuantity: number;
  warehousePurchasePrice: number;
  sellingPrice?: number | null;
  salePrice?: number | null;
  retailPrice?: number | null;
  lastMovementAt?: string | null;
};

export type InventoryRow = BranchInventoryItem & {
  productName: string;
  categoryName: string;
};
