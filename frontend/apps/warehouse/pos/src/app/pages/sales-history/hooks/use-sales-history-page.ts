import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchSalesHistoryRows } from '../services/sales-history.api';
import type {
  SaleDocumentListItem,
  SalesHistoryStatusFilter,
} from '../types/sales-history.types';
import {
  normalizeForSearch,
  resolveCustomerName,
  resolveDisplayName,
  toLocalDateInputValue,
} from '../utils/sales-history.utils';

export function useSalesHistoryPage() {
  const [statusFilter, setStatusFilter] = useState<SalesHistoryStatusFilter>('confirmed');
  const [sellerQuery, setSellerQuery] = useState('');
  const [customerQuery, setCustomerQuery] = useState('');
  const [dateQuery, setDateQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<SaleDocumentListItem[]>([]);

  const loadHistory = useCallback(async (): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      setRows(await fetchSalesHistoryRows());
      return true;
    } catch (error) {
      setRows([]);
      setError(error instanceof Error ? error.message : 'Savdo tarixi yuklanmadi');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  const filteredRows = useMemo(() => {
    const normalizedSellerQuery = normalizeForSearch(sellerQuery);
    const normalizedCustomerQuery = normalizeForSearch(customerQuery);

    return rows.filter((row) => {
      if (statusFilter && row.status !== statusFilter) return false;

      const seller = resolveDisplayName(row, [
        'sellerName',
        'sellerFullName',
        'seller',
        'createdByName',
      ]);
      const customer = resolveCustomerName(row);
      const normalizedSeller = normalizeForSearch(seller);
      const normalizedCustomer = normalizeForSearch(customer);
      const rowLocalDate = toLocalDateInputValue(row.createdAt);

      const sellerMatches = normalizedSellerQuery
        ? normalizedSeller.includes(normalizedSellerQuery)
        : true;
      const customerMatches = normalizedCustomerQuery
        ? normalizedCustomer.includes(normalizedCustomerQuery)
        : true;
      const dateMatches = dateQuery ? rowLocalDate === dateQuery : true;

      return sellerMatches && customerMatches && dateMatches;
    });
  }, [customerQuery, dateQuery, rows, sellerQuery, statusFilter]);

  const resetFilters = () => {
    setStatusFilter('confirmed');
    setSellerQuery('');
    setCustomerQuery('');
    setDateQuery('');
  };

  return {
    statusFilter,
    setStatusFilter,
    sellerQuery,
    setSellerQuery,
    customerQuery,
    setCustomerQuery,
    dateQuery,
    setDateQuery,
    loading,
    error,
    filteredRows,
    resetFilters,
    reload: loadHistory,
  };
}
