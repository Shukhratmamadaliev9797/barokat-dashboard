export type ClientItem = {
  id: number;
  name: string;
  surname: string;
  telephone: string | null;
  telephone2: string | null;
  address: string | null;
  assignedUserId?: number | null;
  assignedUserName?: string | null;
  balances?: {
    uzs: number;
    usd: number;
    card: number;
  };
};

export type ClientReconciliationRow = {
  currency: 'UZS' | 'USD' | 'CARD';
  debit: number;
  debitInUzs: number;
  credit: number;
  creditInUzs: number;
  balance: number;
  txCount: number;
};

export type ClientReconciliationResponse = {
  accountId: number;
  dateFrom: string | null;
  dateTo: string | null;
  rows: ClientReconciliationRow[];
};

export type ClientBalanceRow = {
  currency: 'UZS' | 'USD' | 'CARD';
  debit: number;
  credit: number;
  balance: number;
};

export type ClientBalanceResponse = {
  accountId: number;
  rows: ClientBalanceRow[];
};

export type ClientFinancialTransactionItem = {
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

export type CustomerRefundItem = {
  id: number;
  documentNumber: string;
  clientId: number;
  clientName?: string | null;
  paymentType: 'SOM' | 'DOLLAR' | 'KARTA';
  refundDate: string;
  customerAmount: string;
  cashAmount?: string;
  status: 'confirmed' | 'cancelled';
  notes?: string | null;
  createdByUser?: string | null;
  createdAt: string;
};

export type CreateCustomerRefundPayload = {
  clientId: number;
  paymentType: 'SOM' | 'DOLLAR' | 'KARTA';
  customerAmount: number;
  cashAmount?: number;
  warehouseName?: string;
  refundDate?: string;
  dueDate?: string;
  exchangeRate?: number;
  notes?: string;
  createdByUser?: string;
};

export type UpdateCustomerRefundPayload = Partial<CreateCustomerRefundPayload>;

export type CustomerPaymentItem = {
  id: number;
  documentNumber: string;
  clientId: number;
  clientName?: string | null;
  clientPhone?: string | null;
  paymentType: 'SOM' | 'DOLLAR' | 'KARTA';
  paymentDate: string;
  customerAmount: string;
  cashAmount?: string;
  status: 'confirmed' | 'cancelled';
  notes?: string | null;
  createdByUser?: string | null;
  createdAt: string;
};

export type CreateCustomerPaymentPayload = {
  clientId: number;
  paymentType: 'SOM' | 'DOLLAR' | 'KARTA';
  customerAmount: number;
  cashAmount?: number;
  warehouseName?: string;
  paymentDate?: string;
  exchangeRate?: number;
  notes?: string;
  createdByUser?: string;
};

export type CreateClientPayload = {
  name: string;
  surname: string;
  telephone: string;
  telephone2?: string;
  address: string;
  assignedUserId?: number;
};

export type UpdateClientPayload = Partial<CreateClientPayload>;

export type WorkerOption = {
  id: number;
  label: string;
  name?: string;
  phone?: string | null;
  address?: string | null;
};

export type ClientHardDeleteReference = {
  table: string;
  column: string;
  count: number;
};

export type ClientPositiveBalance = {
  currency: string;
  balance: number;
};

export type ClientHardDeleteCheckResponse = {
  canDelete: boolean;
  references: ClientHardDeleteReference[];
  saleDocumentsCount: number;
  positiveBalances: ClientPositiveBalance[];
  reasons: string[];
};

export type ClientHardDeleteResult = {
  ok: boolean;
  reasons: string[];
  message?: string;
};
