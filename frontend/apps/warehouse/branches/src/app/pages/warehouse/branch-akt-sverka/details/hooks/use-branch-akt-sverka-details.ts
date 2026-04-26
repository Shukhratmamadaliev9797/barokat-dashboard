import { useEffect, useMemo, useState } from 'react';
import { fetchBranches } from '../../../../../services/branches.api';
import type {
  BranchAktSverkaSummary,
  BranchFinancialTransaction,
  BranchInfo,
  BranchItem,
} from '../types';
import {
  formatDateTime,
  gatewayApiCandidates,
  getRowCells,
  mapFinancialTransactionRow,
  toArray,
  toObject,
  toYmdLocal,
} from '../utils';

export function useBranchAktSverkaDetails(branchId: number) {
  const [branch, setBranch] = useState<BranchInfo | null>(null);
  const [branches, setBranches] = useState<BranchItem[]>([]);
  const [transactions, setTransactions] = useState<BranchFinancialTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateFrom, setDateFrom] = useState(() => {
    const today = new Date();
    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(today.getDate() - 6);
    return toYmdLocal(lastWeekStart);
  });
  const [dateTo, setDateTo] = useState(() => toYmdLocal(new Date()));

  useEffect(() => {
    let cancelled = false;
    const loadBranches = async () => {
      try {
        const items = await fetchBranches();
        if (!cancelled) setBranches(items);
      } catch {
        if (!cancelled) setBranches([]);
      }
    };
    void loadBranches();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!Number.isInteger(branchId) || branchId <= 0) {
      setError("Fillial ID noto'g'ri");
      setLoading(false);
      return;
    }
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');
      for (const base of gatewayApiCandidates()) {
        try {
          const params = new URLSearchParams({ branchId: String(branchId), page: '1', limit: '200' });
          const [branchRes, txRes] = await Promise.all([
            fetch(`${base}/branches/${branchId}`, { credentials: 'include' }),
            fetch(`${base}/financial-transactions?${params.toString()}`, { credentials: 'include' }),
          ]);
          if (!branchRes.ok || !txRes.ok) continue;
          const branchPayload = await branchRes.json().catch(() => null);
          const txPayload = await txRes.json().catch(() => null);
          const branchData = toObject<{ id?: number; name?: string }>(branchPayload);
          const txRowsRaw = toArray<Record<string, unknown>>(txPayload);
          const txRows = txRowsRaw.map(mapFinancialTransactionRow);
          if (cancelled) return;
          setBranch({ id: Number(branchData?.id ?? branchId), name: String(branchData?.name ?? `Fillial #${branchId}`) });
          setTransactions(txRows);
          setLoading(false);
          return;
        } catch {
          continue;
        }
      }
      if (!cancelled) {
        setBranch(null);
        setTransactions([]);
        setError("Akt-sverka ma'lumotlarini yuklab bo'lmadi");
        setLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [branchId]);

  const heading = useMemo(() => branch?.name ?? 'Fillial tanlanmagan', [branch]);

  const filteredRows = useMemo(() => {
    const fromTs = dateFrom ? new Date(`${dateFrom}T00:00:00`).getTime() : null;
    const toTs = dateTo ? new Date(`${dateTo}T23:59:59.999`).getTime() : null;
    return transactions
      .filter((row) => {
        const isAdjustment = String(row.type ?? '').toUpperCase() === 'ADJUSTMENT';
        const hasReferenceType = Boolean(String(row.referenceType ?? '').trim());
        const isZeroAmount = Number(row.amount ?? 0) === 0;
        return !(isAdjustment && !hasReferenceType && isZeroAmount);
      })
      .filter((row) => {
        const ts = new Date(row.transactionDate).getTime();
        if (Number.isNaN(ts)) return false;
        if (fromTs != null && ts < fromTs) return false;
        if (toTs != null && ts > toTs) return false;
        return true;
      })
      .sort((a, b) => {
        const left = new Date(a.transactionDate).getTime();
        const right = new Date(b.transactionDate).getTime();
        if (left !== right) return left - right;
        return a.id - b.id;
      });
  }, [dateFrom, dateTo, transactions]);

  const summary = useMemo<BranchAktSverkaSummary>(() => {
    const seed = { usdDebit: 0, usdCredit: 0, uzsDebit: 0, uzsCredit: 0 };
    for (const item of filteredRows) {
      const cells = getRowCells(item);
      seed.usdDebit += cells.usdDebit ?? 0;
      seed.usdCredit += cells.usdCredit ?? 0;
      seed.uzsDebit += cells.uzsDebit ?? 0;
      seed.uzsCredit += cells.uzsCredit ?? 0;
    }
    return { ...seed, usdBalance: seed.usdDebit - seed.usdCredit, uzsBalance: seed.uzsDebit - seed.uzsCredit };
  }, [filteredRows]);

  const searchableRows = useMemo(
    () =>
      filteredRows.map((item) => ({
        ...item,
        formattedDateTime: formatDateTime(item.transactionDate),
      })),
    [filteredRows],
  );

  return {
    branches,
    dateFrom,
    dateTo,
    error,
    heading,
    loading,
    searchableRows,
    setDateFrom,
    setDateTo,
    summary,
  };
}
