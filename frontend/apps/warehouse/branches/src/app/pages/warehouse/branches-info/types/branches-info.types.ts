import type {
  BranchHardDeleteCheckResponse,
  BranchItem,
} from '../../../../services/branches.api';

export type BranchesInfoFilters = {
  searchQuery: string;
  regionFilter: string;
};

export type BranchesInfoDeleteState = {
  deleteTarget: BranchItem | null;
  deleteCheck: BranchHardDeleteCheckResponse | null;
  isDeleteCheckLoading: boolean;
  showDeleteBlockedModal: boolean;
  isDeleting: boolean;
};
