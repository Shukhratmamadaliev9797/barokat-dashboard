import type { BranchItem } from '../../../../../services/branches.api';

export type { BranchItem };

export type BranchInfo = {
  id: number;
  name: string;
};

export type BranchFinancialTransaction = {
  id: number;
  type: string;
  direction: 'DEBIT' | 'CREDIT';
  currency: 'UZS' | 'USD' | 'CARD';
  amount: number;
  transactionDate: string;
  referenceType?: string | null;
  referenceId?: number | null;
  notes?: string | null;
};

export type BranchAktSverkaRowCells = {
  usdDebit: number | null;
  usdCredit: number | null;
  uzsDebit: number | null;
  uzsCredit: number | null;
};

export type BranchAktSverkaSummary = {
  usdDebit: number;
  usdCredit: number;
  uzsDebit: number;
  uzsCredit: number;
  usdBalance: number;
  uzsBalance: number;
};
