import type {
  SupplierAktSverkaReportResult,
  SupplierFinancialTransactionItem,
} from '../types';

export function buildSupplierAktSverkaReport(
  rows: SupplierFinancialTransactionItem[],
  dateFrom: string,
  dateTo: string,
): SupplierAktSverkaReportResult {
  const fromTs = dateFrom ? new Date(`${dateFrom}T00:00:00`).getTime() : null;
  const toTs = dateTo ? new Date(`${dateTo}T23:59:59.999`).getTime() : null;

  const filteredRows = rows.filter((row) => {
    const ts = new Date(row.transactionDate).getTime();
    if (Number.isNaN(ts)) return false;
    if (fromTs != null && ts < fromTs) return false;
    if (toTs != null && ts > toTs) return false;
    return true;
  });

  const usdDebit = filteredRows.reduce((acc, row) => {
    const currency = String(row.currency ?? '').toUpperCase();
    return acc + (currency === 'USD' && row.direction === 'DEBIT' ? row.amount : 0);
  }, 0);
  const usdCredit = filteredRows.reduce((acc, row) => {
    const currency = String(row.currency ?? '').toUpperCase();
    return acc + (currency === 'USD' && row.direction === 'CREDIT' ? row.amount : 0);
  }, 0);
  const uzsDebit = filteredRows.reduce((acc, row) => {
    const currency = String(row.currency ?? '').toUpperCase();
    const isUzsGroup = currency === 'UZS' || currency === 'CARD';
    return acc + (isUzsGroup && row.direction === 'DEBIT' ? row.amount : 0);
  }, 0);
  const uzsCredit = filteredRows.reduce((acc, row) => {
    const currency = String(row.currency ?? '').toUpperCase();
    const isUzsGroup = currency === 'UZS' || currency === 'CARD';
    return acc + (isUzsGroup && row.direction === 'CREDIT' ? row.amount : 0);
  }, 0);

  return {
    filteredRows,
    summary: {
      usd: { debit: usdDebit, credit: usdCredit, balance: usdDebit - usdCredit },
      uzs: { debit: uzsDebit, credit: uzsCredit, balance: uzsDebit - uzsCredit },
    },
  };
}

export function sortSupplierAktSverkaTransactions(
  rows: SupplierFinancialTransactionItem[],
) {
  return [...rows].sort((a, b) => {
    const left = new Date(a.transactionDate).getTime();
    const right = new Date(b.transactionDate).getTime();
    if (left !== right) return left - right;
    return Number(a.id) - Number(b.id);
  });
}
