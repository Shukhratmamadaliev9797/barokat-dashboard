import { useEffect, useMemo, useState } from 'react';
import type { BranchItem } from '../types';
import { formatAddress, gatewayApiCandidates, normalizeBranch, toArray } from '../utils';

export function useBranchAktSverkaPage() {
  const [rows, setRows] = useState<BranchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');
      for (const base of gatewayApiCandidates()) {
        const response = await fetch(`${base}/branches`, {
          credentials: 'include',
        }).catch(() => null);
        if (!response?.ok) continue;
        const payload = await response.json().catch(() => null);
        const branchRows = toArray<Record<string, unknown>>(payload)
          .map(normalizeBranch)
          .filter((item): item is BranchItem => item !== null);
        if (cancelled) return;
        setRows(branchRows);
        setLoading(false);
        return;
      }
      if (cancelled) return;
      setRows([]);
      setLoading(false);
      setError("Filliallar ro'yxatini yuklab bo'lmadi");
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return rows.filter((item) => {
      if (!normalizedQuery) return true;
      return [item.name, item.code, item.phoneNumber, formatAddress(item)].some((value) =>
        String(value ?? '').toLowerCase().includes(normalizedQuery),
      );
    });
  }, [query, rows]);

  return {
    error,
    filteredRows,
    loading,
    query,
    setQuery,
  };
}
