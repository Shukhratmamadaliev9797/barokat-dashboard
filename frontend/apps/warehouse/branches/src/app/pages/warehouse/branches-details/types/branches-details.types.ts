import type {
  BranchHardDeleteCheckResponse,
  BranchItem,
  BranchWorkerItem,
} from '../../../../services/branches.api';

export type BranchBalanceCurrency = 'UZS' | 'USD' | 'CARD';

export type BranchBalanceRow = {
  currency: BranchBalanceCurrency;
  debit: number;
  credit: number;
  balance: number;
  txCount: number;
};

export type BranchDetailsState = {
  branch: BranchItem | null;
  workers: BranchWorkerItem[];
  loading: boolean;
  hasLoadError: boolean;
  balanceRows: BranchBalanceRow[];
  balanceLoading: boolean;
};

export type BranchDeleteFlowState = {
  deleteTarget: BranchItem | null;
  isDeleting: boolean;
  deleteCheck: BranchHardDeleteCheckResponse | null;
  isDeleteCheckLoading: boolean;
  showDeleteBlockedModal: boolean;
};
