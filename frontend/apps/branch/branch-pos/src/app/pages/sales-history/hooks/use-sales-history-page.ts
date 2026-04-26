import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchSalesHistory } from '../services';
import type { SaleDocumentListResponse, SaleDocumentStatus } from '../types';

export function useSalesHistoryPage() {
  const [status, setStatus] = useState<'' | SaleDocumentStatus>('confirmed');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SaleDocumentListResponse>({
    count: 0,
    results: [],
    totalPages: 1,
    page: 1,
    limit: 20,
  });

  const loadHistory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchSalesHistory(status));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Savdo tarixi yuklanmadi');
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  const filteredRows = useMemo(() => {
    const trimmed = query.trim().toLocaleLowerCase('uz-UZ');
    if (!trimmed) return data.results;
    return data.results.filter((row) =>
      row.documentNumber.toLocaleLowerCase('uz-UZ').includes(trimmed),
    );
  }, [data.results, query]);

  const rowIndexMap = useMemo(
    () => new Map(filteredRows.map((row, index) => [row.id, index + 1])),
    [filteredRows],
  );

  return {
    error,
    filteredRows,
    loading,
    query,
    reload: loadHistory,
    rowIndexMap,
    setQuery,
    setStatus,
    status,
  };
}
