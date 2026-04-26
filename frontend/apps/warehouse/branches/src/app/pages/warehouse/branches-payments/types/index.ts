import type { BranchPaymentStatus } from '../../../../services/branches.api';

export type PaymentMethod = 'som' | 'dollar' | 'karta';

export type BranchPaymentRow = {
  id: number;
  documentNumber?: string | null;
  createdByName?: string | null;
  branchId: number;
  branchName: string;
  paymentMethod: PaymentMethod;
  status: BranchPaymentStatus;
  amount: number;
  date: string;
  note: string;
};

export type BranchBalances = {
  uzs: number;
  usd: number;
  card: number;
};

export type StatusFilter = 'active' | 'cancelled' | 'all';
