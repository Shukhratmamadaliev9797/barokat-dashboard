export type AnyRecord = Record<string, unknown>;

export type SupplierBalances = {
  uzs: number;
  usd: number;
  card: number;
};

export type SupplierItem = {
  id: number;
  name: string;
  telephone?: string | null;
  telephone2?: string | null;
  address?: string | null;
  term?: string | null;
  balances: SupplierBalances;
};

export type SupplierCreatePayload = {
  name: string;
  telephone: string;
  telephone2?: string;
  address: string;
  term?: string;
};

export type SupplierUpdatePayload = Partial<SupplierCreatePayload>;

export type SupplierBalanceRow = {
  currency: 'UZS' | 'USD' | 'CARD';
  debit: number;
  credit: number;
  balance: number;
};

export type SupplierBalanceResponse = {
  accountId: number;
  rows: SupplierBalanceRow[];
};

export type SupplierAktSverkaRow = {
  currency: 'UZS' | 'USD' | 'CARD';
  debit: number;
  debitInUzs: number;
  credit: number;
  creditInUzs: number;
  balance: number;
  txCount: number;
};

export type SupplierAktSverkaResponse = {
  accountId: number;
  dateFrom: string | null;
  dateTo: string | null;
  rows: SupplierAktSverkaRow[];
};

export type SupplierPaymentPayload = {
  amount: number;
  currency: 'UZS' | 'USD' | 'CARD';
  paymentMethod: 'CASH_UZS' | 'CASH_USD' | 'CARD' | 'TRANSFER';
  exchangeRate?: number;
  notes?: string;
  transactionDate?: string;
  direction?: 'DEBIT' | 'CREDIT';
};

export type SupplierPaymentUpdatePayload = SupplierPaymentPayload & {
  supplierId: number;
};

export type SupplierPaymentResponse = {
  id: number;
  documentNumber?: string;
  supplierId: number;
  amount: number;
  currency: string;
  paymentMethod: string;
  exchangeRate?: number;
  notes?: string;
  transactionDate: string;
};

export type SupplierFinancialTransactionItem = {
  id: number;
  financialAccountId: number;
  type: string;
  direction: 'DEBIT' | 'CREDIT';
  amount: number;
  currency: 'UZS' | 'USD' | 'CARD';
  exchangeRate: number;
  amountInUzs: number;
  paymentMethod?: string | null;
  referenceId?: number | null;
  referenceType?: string | null;
  branchId?: number | null;
  transactionDate: string;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type SupplierPaymentListItem = {
  id: number;
  documentNumber?: string | null;
  supplierId: number;
  supplierName?: string | null;
  direction: 'DEBIT' | 'CREDIT';
  amount: number;
  currency: 'UZS' | 'USD' | 'CARD';
  paymentMethod?: string | null;
  referenceType?: string | null;
  transactionDate: string;
  notes?: string | null;
  createdAt: string;
};

export type SupplierHardDeleteReference = {
  table: string;
  column: string;
  count: number;
};

export type SupplierPositiveBalance = {
  currency: string;
  balance: number;
};

export type SupplierHardDeleteCheckResponse = {
  canDelete: boolean;
  references: SupplierHardDeleteReference[];
  positiveBalances: SupplierPositiveBalance[];
  reasons: string[];
};

export type SupplierHardDeleteResult = {
  ok: boolean;
  reasons: string[];
  message?: string;
};
