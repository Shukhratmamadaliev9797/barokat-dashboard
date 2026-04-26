export type BranchTxQuery = {
  query: <T = unknown>(sql: string, params?: unknown[]) => Promise<T[]>;
};

export type RecreateApprovedArtifactsParams = {
  requestId: number;
  requestNumber: string;
  branchId: number;
  sourceWarehouseId: number;
  actorUserId: string;
  approvedByUserId?: string;
  approvedAt: Date;
};
