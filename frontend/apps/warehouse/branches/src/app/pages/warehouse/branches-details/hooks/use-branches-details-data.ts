import { useEffect, useMemo, useRef, useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import {
  fetchBranchById,
  fetchBranchWorkers,
  type BranchItem,
  type BranchWorkerItem,
} from '../../../../services/branches.api';
import { gatewayApiBase } from '../../../../services/branches.api.shared';
import type { BranchBalanceCurrency, BranchBalanceRow } from '../types';
import { getFullAddress, normalizeCurrency } from '../utils';

type Params = {
  branchId: number;
};

export function useBranchesDetailsData({ branchId }: Params) {
  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;

  const [branch, setBranch] = useState<BranchItem | null>(null);
  const [workers, setWorkers] = useState<BranchWorkerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [balanceRows, setBalanceRows] = useState<BranchBalanceRow[]>([]);
  const [balanceLoading, setBalanceLoading] = useState(false);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      if (!Number.isInteger(branchId) || branchId <= 0) {
        if (!mounted) return;
        toastRef.current.error("Noto'g'ri fillial havolasi");
        setHasLoadError(true);
        setLoading(false);
        return;
      }

      setLoading(true);
      setHasLoadError(false);

      const [branchResult, workersResult] = await Promise.allSettled([
        fetchBranchById(branchId),
        fetchBranchWorkers(branchId),
      ]);

      if (!mounted) return;

      if (branchResult.status === 'fulfilled' && branchResult.value) {
        setBranch(branchResult.value);
      } else {
        setBranch(null);
        setHasLoadError(true);
        if (branchResult.status === 'rejected') {
          console.error('BranchesDetailsPage: failed to load branch', branchResult.reason);
          toastRef.current.error("Ma'lumotlarni yuklab bo'lmadi. Qayta urinib ko'ring.");
        } else {
          toastRef.current.error('Fillial topilmadi');
        }
      }

      if (workersResult.status === 'fulfilled') {
        setWorkers(workersResult.value);
      } else {
        setWorkers([]);
        console.error('BranchesDetailsPage: failed to load workers', workersResult.reason);
        toastRef.current.error("Hodimlar ro'yxatini yuklab bo'lmadi.");
      }

      setLoading(false);
    };

    void load();
    return () => {
      mounted = false;
    };
  }, [branchId]);

  useEffect(() => {
    if (!Number.isInteger(branchId) || branchId <= 0) return;

    let mounted = true;
    const loadBranchBalance = async () => {
      setBalanceLoading(true);
      try {
        const params = new URLSearchParams({
          branchId: String(branchId),
          page: '1',
          limit: '200',
        });
        const response = await fetch(
          `${gatewayApiBase()}/financial-transactions?${params.toString()}`,
          { credentials: 'include' },
        );
        if (!response.ok) throw new Error("Hisob ma'lumotlarini yuklab bo'lmadi");

        const payload = (await response.json().catch(() => null)) as
          | {
              data?: { results?: Array<Record<string, unknown>> };
              results?: Array<Record<string, unknown>>;
            }
          | null;

        const txRows = payload?.data?.results ?? payload?.results ?? [];
        const seed: Record<BranchBalanceCurrency, BranchBalanceRow> = {
          UZS: { currency: 'UZS', debit: 0, credit: 0, balance: 0, txCount: 0 },
          USD: { currency: 'USD', debit: 0, credit: 0, balance: 0, txCount: 0 },
          CARD: { currency: 'CARD', debit: 0, credit: 0, balance: 0, txCount: 0 },
        };

        for (const row of txRows) {
          const currency = normalizeCurrency(row.currency);
          const direction = String(row.direction ?? '').toUpperCase();
          const amount = Number(row.amount ?? 0);
          if (!Number.isFinite(amount) || amount <= 0) continue;

          seed[currency].txCount += 1;
          if (direction === 'CREDIT') seed[currency].credit += amount;
          else seed[currency].debit += amount;
        }

        const nextRows = (['UZS', 'USD', 'CARD'] as const).map((currency) => ({
          ...seed[currency],
          balance: seed[currency].debit - seed[currency].credit,
        }));

        if (mounted) setBalanceRows(nextRows);
      } catch (err) {
        if (!mounted) return;
        setBalanceRows([]);
        console.error('BranchesDetailsPage: failed to load balance', err);
        toastRef.current.error("Hisob ma'lumotlarini yuklab bo'lmadi.");
      } finally {
        if (mounted) setBalanceLoading(false);
      }
    };

    void loadBranchBalance();
    return () => {
      mounted = false;
    };
  }, [branchId]);

  const fullAddress = useMemo(() => getFullAddress(branch), [branch]);

  return {
    balanceLoading,
    balanceRows,
    branch,
    fullAddress,
    hasLoadError,
    loading,
    workers,
  };
}
