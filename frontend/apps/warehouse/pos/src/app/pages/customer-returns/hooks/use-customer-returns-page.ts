import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  fetchCustomerReturns,
  getCustomerReturnsErrorMessage,
} from '../services/customer-returns.api';
import type {
  ReturnStatusFilter,
  SaleDocumentListItem,
} from '../types/customer-returns.types';
import { resolveFromRecord, toDateInputValue } from '../utils/customer-returns.utils';

export function useCustomerReturnsPage() {
  const [customerQuery, setCustomerQuery] = useState('');
  const [sellerQuery, setSellerQuery] = useState('');
  const [dateQuery, setDateQuery] = useState('');
  const [returnStatus, setReturnStatus] = useState<ReturnStatusFilter>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<SaleDocumentListItem[]>([]);

  const loadRows = useCallback(async (): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      setRows(await fetchCustomerReturns());
      return true;
    } catch (errorValue) {
      setError(getCustomerReturnsErrorMessage(errorValue));
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRows();
  }, [loadRows]);

  const filteredRows = useMemo(() => {
    const customerSearch = customerQuery.trim().toLocaleLowerCase('uz-UZ');
    const sellerSearch = sellerQuery.trim().toLocaleLowerCase('uz-UZ');

    return rows.filter((row) => {
      if (returnStatus && row.status !== returnStatus) return false;
      if (dateQuery && toDateInputValue(row.createdAt) !== dateQuery) return false;

      if (customerSearch) {
        const customerName = resolveFromRecord(row, [
          'customerName',
          'customerFullName',
          'partyName',
        ]).toLocaleLowerCase('uz-UZ');
        if (!customerName.includes(customerSearch)) return false;
      }

      if (sellerSearch) {
        const sellerName = resolveFromRecord(row, [
          'sellerName',
          'sellerFullName',
          'seller',
          'createdByName',
        ]).toLocaleLowerCase('uz-UZ');
        if (!sellerName.includes(sellerSearch)) return false;
      }

      return true;
    });
  }, [customerQuery, sellerQuery, dateQuery, returnStatus, rows]);

  const rowIndexMap = useMemo(
    () => new Map(filteredRows.map((row, index) => [row.id, index + 1])),
    [filteredRows],
  );

  const resetFilters = () => {
    setCustomerQuery('');
    setSellerQuery('');
    setDateQuery('');
    setReturnStatus('');
  };

  return {
    customerQuery,
    setCustomerQuery,
    sellerQuery,
    setSellerQuery,
    dateQuery,
    setDateQuery,
    returnStatus,
    setReturnStatus,
    loading,
    error,
    filteredRows,
    rowIndexMap,
    resetFilters,
    reload: loadRows,
  };
}
