export type BranchPaymentType = 'SOM' | 'DOLLAR' | 'KARTA';
export type BranchPaymentStatus = 'active' | 'cancelled';

export type BranchPaymentItem = {
  id: number;
  documentNumber?: string | null;
  createdByName?: string | null;
  createdByUserId?: number | null;
  createdByUsername?: string | null;
  createdBy?: {
    name?: string | null;
    surname?: string | null;
    username?: string | null;
  } | null;
  branchId: number;
  branchName: string;
  paymentType: BranchPaymentType;
  amount: number;
  transactionDate: string;
  notes?: string | null;
  status: BranchPaymentStatus;
};

export type BranchBalanceResponse = {
  accountId: number;
  rows: Array<{
    currency: 'UZS' | 'USD' | 'CARD';
    debit: number;
    credit: number;
    balance: number;
  }>;
};
