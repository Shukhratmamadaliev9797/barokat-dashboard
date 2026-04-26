import type { SupplierPaymentListItem } from '../../suppliers/services/suppliers.api';
import type { SupplierPaymentsDirection } from '../types';
import { supplierPaymentTypeValue } from './supplier-payments-page.utils';

export function resolveSupplierPaymentsPaths(
  pathname: string,
  transactionDirection: SupplierPaymentsDirection,
) {
  const isMainWarehouse = pathname.startsWith('/main-warehouse');
  const suppliersPath = isMainWarehouse
    ? '/main-warehouse/suppliers'
    : '/suppliers';
  const incomingPaymentsPath = isMainWarehouse
    ? '/main-warehouse/suppliers/payments-in'
    : '/suppliers/payments-in';
  const outgoingPaymentsPath = isMainWarehouse
    ? '/main-warehouse/suppliers/payments-out'
    : '/suppliers/payments-out';
  const supplierAktSverkaBasePath = isMainWarehouse
    ? '/main-warehouse/suppliers/akt-sverka'
    : '/suppliers/akt-sverka';
  const currentPaymentsPath =
    transactionDirection === 'DEBIT'
      ? incomingPaymentsPath
      : outgoingPaymentsPath;

  return { suppliersPath, currentPaymentsPath, supplierAktSverkaBasePath };
}

type FilterParams = {
  supplierName: string;
  paymentType: string;
  fromDate: string;
  toDate: string;
};

export function filterSupplierPaymentRows(
  rows: SupplierPaymentListItem[],
  filters: FilterParams,
) {
  const supplierKeyword = filters.supplierName.trim().toLowerCase();
  return rows.filter((row) => {
    if (
      supplierKeyword &&
      !String(row.supplierName ?? '').toLowerCase().includes(supplierKeyword)
    ) {
      return false;
    }
    if (filters.paymentType && supplierPaymentTypeValue(row) !== filters.paymentType) {
      return false;
    }
    const rowDate = row.transactionDate ? String(row.transactionDate).slice(0, 10) : '';
    if (filters.fromDate && rowDate && rowDate < filters.fromDate) return false;
    if (filters.toDate && rowDate && rowDate > filters.toDate) return false;
    if ((filters.fromDate || filters.toDate) && !rowDate) return false;
    return true;
  });
}
