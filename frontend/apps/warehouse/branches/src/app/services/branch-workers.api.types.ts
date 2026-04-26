export type BranchWorkerRole = {
  id: number;
  name: string;
};

export type BranchWorkerUser = {
  id: number;
  username: string;
  name?: string | null;
  surname?: string | null;
  phoneNumber?: string | null;
  role?: BranchWorkerRole | null;
  createdAt?: string;
};

export type BranchWorkerHardDeleteCheckResponse = {
  canDelete: boolean;
  references: Array<{ table: string; column: string; count: number }>;
  reasons: string[];
};

export type DeleteWorkerResult = {
  ok: boolean;
  message?: string;
};

export type PermissionRow = {
  id: number;
  method: string;
  path: string;
};

