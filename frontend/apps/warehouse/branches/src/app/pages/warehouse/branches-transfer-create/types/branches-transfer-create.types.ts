import type { BranchItem } from '../../../../services/branches.api';
import type { EditableOrderLine } from '../../branches-order-details/types';
import type { SearchVariantItem } from '../../branches-order-create/types';

export type SubmitResult = {
  success: boolean;
  message?: string;
};

export type BranchesTransferCreateState = {
  branches: BranchItem[];
  userLabel: string;
  selectedBranchId: string;
  search: string;
  searchResults: SearchVariantItem[];
  searching: boolean;
  loadingMoreResults: boolean;
  hasMoreResults: boolean;
  editableItems: EditableOrderLine[];
  orderItemsSum: number;
  submitting: boolean;
  loadingInitial: boolean;
  error: string;
  isEditMode: boolean;
};
