import { useEffect, useMemo, useState } from 'react';
import {
  fetchClientById,
  fetchClientsList,
  fetchClientFinancialTransactions,
  fetchClientReconciliation,
  type ClientFinancialTransactionItem,
  type ClientItem,
} from '../../../../services/clients.api';
import type {
  ClientSearchItem,
  ClientSearchMode,
  ClientSearchStatus,
} from '@frontend-nx2/ui';
import type { LedgerSummary } from '../types';
import {
  buildLedgerSummary,
  filterTransactionsByDateRange,
  toYmdLocal,
} from '../utils/customer-akt-sverka-detail.utils';

type Params = {
  apiBase: string;
  clientId: number;
};

export function useCustomerAktSverkaDetailPage({ apiBase, clientId }: Params) {
  const [client, setClient] = useState<ClientItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingReport, setLoadingReport] = useState(false);
  const [dateFrom, setDateFrom] = useState(() => {
    const today = new Date();
    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(today.getDate() - 6);
    return toYmdLocal(lastWeekStart);
  });
  const [dateTo, setDateTo] = useState(() => toYmdLocal(new Date()));
  const [transactions, setTransactions] = useState<ClientFinancialTransactionItem[]>([]);
  const [summary, setSummary] = useState<LedgerSummary | null>(null);
  const [isClientSearchOpen, setIsClientSearchOpen] = useState(false);
  const [clientSearchQuery, setClientSearchQuery] = useState('');
  const [clientSearchMode, setClientSearchMode] = useState<ClientSearchMode>('name');
  const [clientSearchStatus, setClientSearchStatus] =
    useState<ClientSearchStatus>('idle');
  const [clientOptions, setClientOptions] = useState<ClientItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    const loadClients = async () => {
      setClientSearchStatus('loading');
      try {
        const rows = await fetchClientsList(apiBase);
        if (cancelled) return;
        setClientOptions(rows);
        setClientSearchStatus('success');
      } catch {
        if (cancelled) return;
        setClientOptions([]);
        setClientSearchStatus('error');
      }
    };
    void loadClients();
    return () => {
      cancelled = true;
    };
  }, [apiBase]);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      const item = await fetchClientById(apiBase, clientId);
      if (cancelled) return;
      setClient(item);
      setLoading(false);
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [apiBase, clientId]);

  useEffect(() => {
    if (!clientId) return;
    let cancelled = false;
    const loadReport = async () => {
      setLoadingReport(true);
      const reconciliation = await fetchClientReconciliation(apiBase, clientId, {
        dateFrom,
        dateTo,
      });
      if (cancelled) return;

      if (!reconciliation?.accountId) {
        setTransactions([]);
        setSummary(null);
        setLoadingReport(false);
        return;
      }

      const txRows = await fetchClientFinancialTransactions(apiBase, {
        financialAccountId: reconciliation.accountId,
        dateFrom,
        dateTo,
        limit: 200,
      });
      if (cancelled) return;

      const filteredRows = filterTransactionsByDateRange(txRows, dateFrom, dateTo);
      setTransactions(filteredRows);
      setSummary(buildLedgerSummary(filteredRows));
      setLoadingReport(false);
    };
    void loadReport();
    return () => {
      cancelled = true;
    };
  }, [apiBase, clientId, dateFrom, dateTo]);

  const heading = useMemo(
    () =>
      `${client?.name ?? ''} ${client?.surname ?? ''}`.trim() ||
      'Xaridor tanlanmagan',
    [client],
  );

  const orderedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => {
      const left = new Date(a.transactionDate).getTime();
      const right = new Date(b.transactionDate).getTime();
      if (left !== right) return left - right;
      return Number(a.id) - Number(b.id);
    });
  }, [transactions]);

  const clientSearchItems = useMemo<ClientSearchItem[]>(() => {
    const normalized = clientSearchQuery.trim().toLowerCase();
    return clientOptions
      .filter((item) => {
        if (!normalized) return true;
        if (clientSearchMode === 'phone') {
          return [item.telephone, item.telephone2].some((phone) =>
            String(phone ?? '').toLowerCase().includes(normalized),
          );
        }
        return [item.name, item.surname].some((part) =>
          String(part ?? '').toLowerCase().includes(normalized),
        );
      })
      .map((item) => ({
        id: item.id,
        name: `${item.name ?? ''} ${item.surname ?? ''}`.trim() || '-',
        phone: item.telephone || '-',
        subtitle: item.address || '',
      }));
  }, [clientOptions, clientSearchMode, clientSearchQuery]);

  return {
    clientId,
    clientSearchItems,
    clientSearchMode,
    clientSearchQuery,
    clientSearchStatus,
    dateFrom,
    dateTo,
    heading,
    isClientSearchOpen,
    loading,
    loadingReport,
    orderedTransactions,
    summary,
    setClientSearchMode,
    setClientSearchQuery,
    setDateFrom,
    setDateTo,
    setIsClientSearchOpen,
  };
}

