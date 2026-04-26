export type CashbookApiRow = {
  id: number;
  type: string;
  direction: 'DEBIT' | 'CREDIT' | string;
  paymentMethod: string | null;
  amount: number;
  transactionDate: string;
  referenceType: string | null;
  referenceId: number | null;
  partyName: string | null;
  ownerType?: string | null;
  cashFlowAction?: string | null;
  notes: string | null;
};

export type CashbookApiResponse = {
  results?: CashbookApiRow[];
};

export type CashbookTableRow = {
  id: number;
  document: string;
  party: string;
  description: string;
  amountIn: number;
  amountOut: number;
};

export type SalesReportsTotals = {
  totalIn: number;
  totalOut: number;
  closingBalance: number;
};

export type SalesReportsState = {
  dateFrom: string;
  dateTo: string;
  loading: boolean;
  error: string;
  tableRows: CashbookTableRow[];
  totals: SalesReportsTotals;
  setDateFrom: (value: string) => void;
  setDateTo: (value: string) => void;
};
