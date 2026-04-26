import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchBranches, type BranchItem } from '../../../../services/branches.api';
import { branchMatchesFilters } from '../utils';

type LoadError = {
  type: 'network' | 'unknown';
  message: string;
};

function isNetworkErrorMessage(message: string) {
  const normalized = message.toLowerCase();
  return (
    normalized.includes('failed to fetch') ||
    normalized.includes('network') ||
    normalized.includes('load failed') ||
    normalized.includes('connection') ||
    normalized.includes('timeout')
  );
}

export function useBranchesInfoData() {
  const [rows, setRows] = useState<BranchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<LoadError | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('');

  const load = useCallback(async (withLoading = true) => {
    if (withLoading) setLoading(true);
    setLoadError(null);
    try {
      const branches = await fetchBranches();
      setRows(branches);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Ma'lumotlarni yuklab bo'lmadi. Qayta urinib ko'ring.";
      setRows([]);
      setLoadError({
        type: isNetworkErrorMessage(message) ? 'network' : 'unknown',
        message,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filteredRows = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();
    return rows.filter((row) => branchMatchesFilters(row, normalizedSearch, regionFilter));
  }, [regionFilter, rows, searchQuery]);

  const regionOptions = useMemo(
    () =>
      [
        ...new Set(
          rows
            .map((row) => (row.region ?? '').trim())
            .filter((value) => value.length > 0),
        ),
      ].sort((a, b) => a.localeCompare(b)),
    [rows],
  );

  const rowIndexMap = useMemo(
    () => new Map(filteredRows.map((row, index) => [row.id, index + 1])),
    [filteredRows],
  );

  const resetFilters = () => {
    setSearchQuery('');
    setRegionFilter('');
  };

  return {
    filteredRows,
    load,
    loadError,
    loading,
    regionFilter,
    regionOptions,
    resetFilters,
    rowIndexMap,
    rows,
    searchQuery,
    retryLoad: () => void load(true),
    setRegionFilter,
    setSearchQuery,
  };
}
