export type BranchStatus = 'active' | 'inactive' | 'archived';

export type BranchItem = {
  id: number;
  name: string;
  code: string;
  status: BranchStatus;
  phoneNumber?: string | null;
  email?: string | null;
  addressLine1: string;
  city?: string | null;
  region?: string | null;
  postalCode?: string | null;
  countryCode: string;
  timezone?: string | null;
  notes?: string | null;
  archivedAt?: string | null;
  archivedBy?: string | null;
  archiveReason?: string | null;
  inventoryCount?: number;
  createdAt?: string;
  updatedAt?: string;
};

export type CreateBranchPayload = {
  name: string;
  branchDocument?: string;
  addressLine1: string;
  status?: BranchStatus;
  phoneNumber?: string;
  email?: string;
  city?: string;
  region?: string;
  notes?: string;
};

export type BranchWorkerItem = {
  id: number;
  username: string;
  name?: string | null;
  surname?: string | null;
  phoneNumber?: string | null;
  email?: string | null;
  createdAt?: string;
  role?: {
    id: number;
    name: string;
  } | null;
};

export type CurrentUserBranchAssignment = {
  branchId: number;
  isPrimary?: boolean | null;
};

