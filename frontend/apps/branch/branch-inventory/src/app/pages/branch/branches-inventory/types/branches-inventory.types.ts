export type BranchInventoryItem = {
  id: number;
  branchId: number;
  bookVariantId: number;
  onHandQuantity?: number | string | null;
  reservedQuantity?: number | string | null;
  warehousePurchasePrice?: number | string | null;
  sellingPrice?: number | string | null;
};

export type InventoryBranchPayload = {
  name?: string;
  id?: number;
};

export type VariantPayload = {
  code?: string;
  title?: string;
  productName?: string | null;
  bookId?: number;
  categoryId?: number | string | null;
};

export type BookPayload = {
  productName?: string | null;
  title?: string;
  categoryId?: number | string | null;
};

export type VariantLabel = {
  productCode: string;
  productName: string;
  categoryId?: number | null;
  categoryName?: string;
};

export type InventoryRow = BranchInventoryItem & {
  productCode: string;
  productName: string;
  categoryId?: number | null;
  categoryName?: string;
};

export type CategoryPayload = {
  id: number;
  name?: string | null;
};
