import type { BranchInventoryItem } from '../../../../services/branches.api';

export type BranchInventoryFilterField = 'productName' | 'productCode';

export type InventoryRow = BranchInventoryItem & {
  productCode: string;
  productName: string;
};

export type InventoryVariantPayload = {
  code?: string;
  title?: string;
  productName?: string | null;
  bookId?: number;
};

export type InventoryBookPayload = {
  productName?: string | null;
  title?: string;
};

export type InventoryVariantLabel = {
  productCode: string;
  productName: string;
};

export type BranchesInventoryTableProps = {
  rows: InventoryRow[];
  loading: boolean;
  error: string;
  totalItems: number;
  tableHeightClass: string;
};
