import type { BranchWarehouseTransferLineItem } from '../../../../services/branches.api';

export type BranchTransferLineRow = BranchWarehouseTransferLineItem & {
  rowIndex: number;
};
