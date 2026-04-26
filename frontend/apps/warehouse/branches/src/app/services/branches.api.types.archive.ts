export type BranchArchiveCheckResponse = {
  canArchive: boolean;
  hasBlockingDocuments: boolean;
  requiresForce: boolean;
  openReplenishmentCount: number;
  openTransferCount: number;
  activeWorkerCount: number;
  totalOnHandQuantity: number;
  totalReservedQuantity: number;
  debtRows: Array<{
    currency: string;
    balance: number;
  }>;
};

export type BranchHardDeleteCheckResponse = {
  canDelete: boolean;
  references: Array<{
    table: string;
    column: string;
    count: number;
  }>;
  reasons: string[];
};

