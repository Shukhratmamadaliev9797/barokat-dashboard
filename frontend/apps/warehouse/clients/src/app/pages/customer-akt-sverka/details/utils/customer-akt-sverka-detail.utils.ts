import type { NavigateFunction } from 'react-router-dom';
import type { ClientFinancialTransactionItem } from '../../../../services/clients.api';
import type { LedgerSummary } from '../types';

export function toYmdLocal(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function filterTransactionsByDateRange(
  rows: ClientFinancialTransactionItem[],
  dateFrom: string,
  dateTo: string,
) {
  const fromTs = dateFrom ? new Date(`${dateFrom}T00:00:00`).getTime() : null;
  const toTs = dateTo ? new Date(`${dateTo}T23:59:59.999`).getTime() : null;

  return rows.filter((row) => {
    const ts = new Date(row.transactionDate).getTime();
    if (Number.isNaN(ts)) return false;
    if (fromTs != null && ts < fromTs) return false;
    if (toTs != null && ts > toTs) return false;
    return true;
  });
}

export function buildLedgerSummary(
  rows: ClientFinancialTransactionItem[],
): LedgerSummary {
  const usdDebit = rows.reduce((acc, row) => {
    const currency = String(row.currency ?? '').toUpperCase();
    return acc + (currency === 'USD' && row.direction === 'DEBIT' ? row.amount : 0);
  }, 0);
  const usdCredit = rows.reduce((acc, row) => {
    const currency = String(row.currency ?? '').toUpperCase();
    return acc + (currency === 'USD' && row.direction === 'CREDIT' ? row.amount : 0);
  }, 0);
  const uzsDebit = rows.reduce((acc, row) => {
    const currency = String(row.currency ?? '').toUpperCase();
    const isUzsGroup = currency === 'UZS' || currency === 'CARD';
    return acc + (isUzsGroup && row.direction === 'DEBIT' ? row.amount : 0);
  }, 0);
  const uzsCredit = rows.reduce((acc, row) => {
    const currency = String(row.currency ?? '').toUpperCase();
    const isUzsGroup = currency === 'UZS' || currency === 'CARD';
    return acc + (isUzsGroup && row.direction === 'CREDIT' ? row.amount : 0);
  }, 0);

  return {
    usd: { debit: usdDebit, credit: usdCredit, balance: usdDebit - usdCredit },
    uzs: { debit: uzsDebit, credit: uzsCredit, balance: uzsDebit - uzsCredit },
  };
}

export function navigateByOperation(
  navigate: NavigateFunction,
  item: ClientFinancialTransactionItem,
) {
  const referenceId = Number(item.referenceId ?? 0);
  if (referenceId <= 0) return;
  const refType = String(item.referenceType ?? '').toLowerCase();

  if (refType === 'sale') {
    navigate(`/pos/sales-history/${referenceId}`);
    return;
  }
  if (refType === 'sale_return') {
    navigate(`/pos/customer-returns/${referenceId}`);
    return;
  }
  if (refType === 'customer_refund') {
    navigate('/clients/customer-refunds', {
      state: { openRefundId: referenceId },
    });
    return;
  }
  if (refType === 'client_payment' || refType === 'customer_payment') {
    navigate('/clients/customer-payments');
  }
}

