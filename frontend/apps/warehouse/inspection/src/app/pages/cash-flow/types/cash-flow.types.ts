export type CashFlowLinePayload = {
  action: string;
  paymentMethod: 'CASH_UZS' | 'CASH_USD' | 'CARD' | 'TRANSFER';
  flowType: 'KIRIM' | 'CHIQIM';
  amount: number;
  note?: string;
};

export type CreateCashFlowPayload = {
  documentDate?: string;
  notes?: string;
  branchId?: number;
  lines: CashFlowLinePayload[];
};

export type CashFlowLineItem = {
  id: number;
  action: string;
  paymentMethod: 'CASH_UZS' | 'CASH_USD' | 'CARD' | 'TRANSFER';
  flowType: 'KIRIM' | 'CHIQIM';
  amount: string;
  currency: 'UZS' | 'USD' | 'CARD';
  exchangeRate: string;
  amountInUzs: string;
  note?: string | null;
};

export type CashFlowItem = {
  id: number;
  documentNumber: string;
  documentDate: string;
  status: 'confirmed' | 'cancelled';
  financialAccountId: number;
  branchId?: number | null;
  totalInUzs: string;
  totalOutUzs: string;
  usdRateSnapshot?: string | null;
  confirmedBy?: string | null;
  notes?: string | null;
  lines: CashFlowLineItem[];
};

export type CashFlowListResponse = {
  count: number;
  results: CashFlowItem[];
  page: number;
  limit: number;
  totalPages: number;
};
