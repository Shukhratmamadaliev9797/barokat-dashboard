export type WorkerInfo = {
  id: number;
  name: string;
  monthlySalary: number;
  phoneNumber: string | null;
};

export type WorkerListItem = {
  id: number;
  name: string;
  phoneNumber: string | null;
  monthlySalary: number;
  uzsBalance: number;
  usdBalance: number;
};

export type WorkerFinancialTransaction = {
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

export type WorkerLedgerSummary = {
  usdDebit: number;
  usdCredit: number;
  uzsDebit: number;
  uzsCredit: number;
  usdBalance: number;
  uzsBalance: number;
};

