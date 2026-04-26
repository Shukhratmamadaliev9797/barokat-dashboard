import { useEffect, useMemo, useState } from 'react';
import type {
  WorkerFinancialTransaction,
  WorkerInfo,
  WorkerLedgerSummary,
  WorkerListItem,
} from '../types';
import { getLedgerCellValues, gatewayApiBase, toArray, toYmdLocal } from '../utils';

type UseWorkerAktSverkaDetailResult = {
  worker: WorkerInfo | null;
  heading: string;
  transactions: WorkerFinancialTransaction[];
  summary: WorkerLedgerSummary;
  workerOptions: WorkerListItem[];
  loading: boolean;
  error: string;
  dateFrom: string;
  dateTo: string;
  setDateFrom: (value: string) => void;
  setDateTo: (value: string) => void;
};

export function useWorkerAktSverkaDetail(
  workerId: number,
): UseWorkerAktSverkaDetailResult {
  const initialDateFrom = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('dateFrom') ?? '';
  }, []);
  const initialDateTo = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('dateTo') ?? '';
  }, []);
  const [worker, setWorker] = useState<WorkerInfo | null>(null);
  const [transactions, setTransactions] = useState<WorkerFinancialTransaction[]>([]);
  const [workerOptions, setWorkerOptions] = useState<WorkerListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateFrom, setDateFrom] = useState(() => {
    if (initialDateFrom) return initialDateFrom;
    const today = new Date();
    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(today.getDate() - 6);
    return toYmdLocal(lastWeekStart);
  });
  const [dateTo, setDateTo] = useState(() => initialDateTo || toYmdLocal(new Date()));

  useEffect(() => {
    let cancelled = false;
    const loadWorkers = async () => {
      const params = new URLSearchParams({ page: '1', take: '200' });
      const response = await fetch(
        `${gatewayApiBase()}/worker-akt-sverka/workers?${params.toString()}`,
        { credentials: 'include' },
      ).catch(() => null);

      if (!response?.ok) {
        if (!cancelled) setWorkerOptions([]);
        return;
      }

      const payload = await response.json().catch(() => null);
      if (cancelled) return;
      setWorkerOptions(toArray<WorkerListItem>(payload));
    };

    void loadWorkers();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!Number.isInteger(workerId) || workerId <= 0) {
      setError("Hodim ID noto'g'ri");
      setLoading(false);
      return;
    }

    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');

      const params = new URLSearchParams();
      if (dateFrom) params.set('dateFrom', dateFrom);
      if (dateTo) params.set('dateTo', dateTo);

      const response = await fetch(
        `${gatewayApiBase()}/worker-akt-sverka/workers/${workerId}?${params.toString()}`,
        { credentials: 'include' },
      ).catch(() => null);

      if (!response?.ok) {
        if (!cancelled) {
          setWorker(null);
          setTransactions([]);
          setError("Akt-sverka ma'lumotlarini yuklab bo'lmadi");
          setLoading(false);
        }
        return;
      }

      const payload = await response.json().catch(() => null);
      if (cancelled) return;

      const workerData = (payload as { worker?: WorkerInfo }).worker;
      const rows = (payload as { transactions?: WorkerFinancialTransaction[] })
        .transactions;

      setWorker(workerData ?? null);
      setTransactions(Array.isArray(rows) ? rows : []);
      setLoading(false);
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [workerId, dateFrom, dateTo]);

  const heading = useMemo(() => worker?.name || 'Hodim tanlanmagan', [worker]);

  const orderedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => {
      const left = new Date(a.transactionDate).getTime();
      const right = new Date(b.transactionDate).getTime();
      if (left !== right) return left - right;
      return Number(a.id) - Number(b.id);
    });
  }, [transactions]);

  const summary = useMemo(() => {
    const seed = { usdDebit: 0, usdCredit: 0, uzsDebit: 0, uzsCredit: 0 };
    for (const item of orderedTransactions) {
      const values = getLedgerCellValues(item);
      seed.usdDebit += values.usdDebit ?? 0;
      seed.usdCredit += values.usdCredit ?? 0;
      seed.uzsDebit += values.uzsDebit ?? 0;
      seed.uzsCredit += values.uzsCredit ?? 0;
    }

    return {
      ...seed,
      usdBalance: seed.usdDebit - seed.usdCredit,
      uzsBalance: seed.uzsDebit - seed.uzsCredit,
    };
  }, [orderedTransactions]);

  return {
    worker,
    heading,
    transactions: orderedTransactions,
    summary,
    workerOptions,
    loading,
    error,
    dateFrom,
    dateTo,
    setDateFrom,
    setDateTo,
  };
}
