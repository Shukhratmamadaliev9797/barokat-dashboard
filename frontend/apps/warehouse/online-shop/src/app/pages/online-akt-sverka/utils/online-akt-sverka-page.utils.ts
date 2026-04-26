export type ClientRow = {
  id: number;
  customerName: string;
  phone: string | null;
  email: string | null;
  financialAccountId: number | null;
  balanceUzs: number;
  balanceUsd: number;
  balanceCard: number;
  txCount: number;
};

export type TransactionRow = {
  id: number;
  type: string;
  direction: 'DEBIT' | 'CREDIT';
  currency: string;
  amount: number;
  transactionDate: string;
  referenceType: string | null;
  referenceId: number | null;
  notes: string | null;
};

export type ClientDetailsResponse = {
  client: {
    id: number;
    customerName: string;
    phone: string | null;
    email: string | null;
    financialAccountId: number | null;
  };
  transactions: TransactionRow[];
};

export function gatewayApiBase() {
  return (import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api').replace(
    /\/$/,
    '',
  );
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';

  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function getTotals(items: TransactionRow[]) {
  let debit = 0;
  let credit = 0;

  for (const row of items) {
    if (row.direction === 'DEBIT') debit += Number(row.amount ?? 0);
    else credit += Number(row.amount ?? 0);
  }

  return {
    debit,
    credit,
    balance: debit - credit,
  };
}
