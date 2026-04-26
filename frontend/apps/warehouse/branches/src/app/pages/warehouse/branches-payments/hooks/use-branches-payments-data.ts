import { useEffect, useMemo, useState } from 'react';
import {
  fetchBranchBalance,
  fetchBranchPayments,
  fetchBranches,
  type BranchItem,
} from '../../../../services/branches.api';
import type { BranchBalances, BranchPaymentRow, StatusFilter } from '../types';
import { toBalances } from '../utils';

function resolveCreatedByName(item: {
  createdByName?: string | null;
  createdByUsername?: string | null;
  username?: string | null;
  userName?: string | null;
  createdBy?: {
    name?: string | null;
    surname?: string | null;
    username?: string | null;
  } | null;
}): string | null {
  const fullName = [item.createdBy?.name, item.createdBy?.surname]
    .map((value) => String(value ?? '').trim())
    .filter(Boolean)
    .join(' ');

  const fallback = [
    item.createdByName,
    fullName,
    item.createdBy?.username,
    item.createdByUsername,
    item.username,
    item.userName,
  ]
    .map((value) => String(value ?? '').trim())
    .find(Boolean);

  return fallback || null;
}

function toRow(item: {
  id: number;
  documentNumber?: string | null;
  createdByName?: string | null;
  createdByUsername?: string | null;
  username?: string | null;
  userName?: string | null;
  createdBy?: {
    name?: string | null;
    surname?: string | null;
    username?: string | null;
  } | null;
  branchId: number;
  branchName?: string;
  paymentType?: string;
  amount?: number | string;
  transactionDate?: string;
  notes?: string | null;
  status?: string;
}): BranchPaymentRow {
  return {
    id: item.id,
    documentNumber: item.documentNumber ?? null,
    createdByName: resolveCreatedByName(item),
    branchId: item.branchId,
    branchName: item.branchName || `Filial #${item.branchId}`,
    paymentMethod:
      item.paymentType === 'DOLLAR'
        ? 'dollar'
        : item.paymentType === 'KARTA'
          ? 'karta'
          : 'som',
    amount: Number(item.amount ?? 0),
    date: item.transactionDate ?? '',
    note: item.notes ?? '',
    status: item.status === 'cancelled' ? 'cancelled' : 'active',
  };
}

export function useBranchesPaymentsData() {
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [branches, setBranches] = useState<BranchItem[]>([]);
  const [rows, setRows] = useState<BranchPaymentRow[]>([]);
  const [branchBalancesMap, setBranchBalancesMap] = useState<Record<number, BranchBalances>>({});
  const [branchIdFilter, setBranchIdFilter] = useState('');
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('active');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setIsLoading(true);
      setLoadError(null);
      try {
        const [branchesResult, paymentsResult] = await Promise.allSettled([
          fetchBranches(),
          fetchBranchPayments({ page: 1, limit: 200, status: statusFilter }),
        ]);
        if (cancelled) return;
        if (branchesResult.status === 'fulfilled') {
          setBranches(branchesResult.value);
        } else {
          setBranches([]);
        }
        if (paymentsResult.status === 'fulfilled') {
          setRows(paymentsResult.value.map(toRow));
        } else {
          setRows([]);
        }
        if (
          branchesResult.status === 'rejected' &&
          paymentsResult.status === 'rejected'
        ) {
          setLoadError("To'lovlar ma'lumotini yuklab bo'lmadi. Qayta urinib ko'ring.");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [statusFilter, reloadTick]);

  useEffect(() => {
    const ids = Array.from(new Set(rows.map((item) => item.branchId)));
    if (ids.length === 0) {
      setBranchBalancesMap({});
      return;
    }

    let cancelled = false;
    const loadBalances = async () => {
      const balances = await Promise.all(
        ids.map(async (id) => {
          try {
            const data = await fetchBranchBalance(id);
            return [id, toBalances(data?.rows ?? [])] as const;
          } catch {
            return [id, { uzs: 0, usd: 0, card: 0 }] as const;
          }
        }),
      );
      if (!cancelled) setBranchBalancesMap(Object.fromEntries(balances));
    };

    void loadBalances();
    return () => {
      cancelled = true;
    };
  }, [rows]);

  const branchById = useMemo(
    () => new Map(branches.map((item) => [item.id, item.name])),
    [branches],
  );

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (branchIdFilter && String(row.branchId) !== branchIdFilter) return false;
      if (paymentTypeFilter && row.paymentMethod !== paymentTypeFilter) return false;
      const rowDate = row.date ? String(row.date).slice(0, 10) : '';
      if (fromDate && rowDate && rowDate < fromDate) return false;
      if (toDate && rowDate && rowDate > toDate) return false;
      if ((fromDate || toDate) && !rowDate) return false;
      return true;
    });
  }, [branchIdFilter, fromDate, paymentTypeFilter, rows, toDate]);

  const resetFilters = () => {
    setBranchIdFilter('');
    setPaymentTypeFilter('');
    setStatusFilter('active');
    setFromDate('');
    setToDate('');
  };

  return {
    isLoading,
    loadError,
    branches,
    rows,
    setRows,
    branchById,
    branchBalancesMap,
    filteredRows,
    branchIdFilter,
    setBranchIdFilter,
    paymentTypeFilter,
    setPaymentTypeFilter,
    statusFilter,
    setStatusFilter,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    resetFilters,
    retryLoad: () => setReloadTick((prev) => prev + 1),
  };
}
