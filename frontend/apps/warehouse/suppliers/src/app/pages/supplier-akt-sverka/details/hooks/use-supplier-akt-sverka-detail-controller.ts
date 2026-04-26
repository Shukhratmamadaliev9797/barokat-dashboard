import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import type {
  SupplierSearchItem,
  SupplierSearchMode,
  SupplierSearchStatus,
} from '@frontend-nx2/ui';
import {
  fetchSupplierById,
  fetchSupplierFinancialTransactions,
  fetchSupplierReconciliation,
  fetchSuppliersList,
  supplierApiBase,
} from '../../../suppliers/services/suppliers.api';
import type {
  SupplierAktSverkaLedgerSummary,
  SupplierFinancialTransactionItem,
  SupplierItem,
} from '../types';
import {
  buildSupplierAktSverkaReport,
  openSupplierAktSverkaPrint,
  resolveSupplierAktSverkaPaths,
  sortSupplierAktSverkaTransactions,
  toYmdLocal,
} from '../utils';

export function useSupplierAktSverkaDetailController() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const supplierId = Number(id ?? 0);
  const apiBase = supplierApiBase();
  const paths = useMemo(
    () => resolveSupplierAktSverkaPaths(location.pathname),
    [location.pathname],
  );

  const [supplier, setSupplier] = useState<SupplierItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadingReport, setLoadingReport] = useState(false);
  const [dateFrom, setDateFrom] = useState(() => {
    const today = new Date();
    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(today.getDate() - 6);
    return toYmdLocal(lastWeekStart);
  });
  const [dateTo, setDateTo] = useState(() => toYmdLocal(new Date()));
  const [transactions, setTransactions] = useState<SupplierFinancialTransactionItem[]>(
    [],
  );
  const [summary, setSummary] = useState<SupplierAktSverkaLedgerSummary | null>(
    null,
  );
  const [isSupplierSearchOpen, setIsSupplierSearchOpen] = useState(false);
  const [supplierSearchQuery, setSupplierSearchQuery] = useState('');
  const [supplierSearchMode, setSupplierSearchMode] =
    useState<SupplierSearchMode>('name');
  const [supplierSearchStatus, setSupplierSearchStatus] =
    useState<SupplierSearchStatus>('idle');
  const [supplierOptions, setSupplierOptions] = useState<SupplierItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setLoadError(null);
      try {
        const item = await fetchSupplierById(apiBase, supplierId);
        if (cancelled) return;
        setSupplier(item);
        if (!item) {
          setLoadError("Ta'minotchi topilmadi");
        }
      } catch {
        if (cancelled) return;
        setSupplier(null);
        setLoadError("Ta'minotchi ma'lumotini yuklab bo'lmadi");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [apiBase, supplierId]);

  useEffect(() => {
    let cancelled = false;
    const loadSuppliers = async () => {
      setSupplierSearchStatus('loading');
      try {
        const rows = await fetchSuppliersList(apiBase);
        if (cancelled) return;
        setSupplierOptions(rows);
        setSupplierSearchStatus('success');
      } catch {
        if (cancelled) return;
        setSupplierOptions([]);
        setSupplierSearchStatus('error');
      }
    };
    void loadSuppliers();
    return () => {
      cancelled = true;
    };
  }, [apiBase]);

  const loadReport = useCallback(async () => {
    if (!supplierId) return;
    setLoadingReport(true);
    try {
      const reconciliation = await fetchSupplierReconciliation(apiBase, supplierId);
      if (!reconciliation?.accountId) {
        setTransactions([]);
        setSummary(null);
        setLoadingReport(false);
        return;
      }

      const txRows = await fetchSupplierFinancialTransactions(apiBase, {
        financialAccountId: reconciliation.accountId,
        dateFrom,
        dateTo,
        limit: 200,
      });
      const report = buildSupplierAktSverkaReport(txRows, dateFrom, dateTo);
      setTransactions(report.filteredRows);
      setSummary(report.summary);
      setLoadError(null);
    } catch {
      setTransactions([]);
      setSummary(null);
      setLoadError("Akt-sverka ma'lumotini yuklab bo'lmadi");
    } finally {
      setLoadingReport(false);
    }
  }, [apiBase, dateFrom, dateTo, supplierId]);

  useEffect(() => {
    if (!supplierId) return;
    void loadReport();
  }, [supplierId, dateFrom, dateTo, loadReport]);

  const heading = useMemo(
    () => supplier?.name || "Ta'minotchi tanlanmagan",
    [supplier],
  );
  const orderedTransactions = useMemo(
    () => sortSupplierAktSverkaTransactions(transactions),
    [transactions],
  );

  const supplierSearchItems = useMemo<SupplierSearchItem[]>(() => {
    const normalized = supplierSearchQuery.trim().toLowerCase();
    return supplierOptions
      .filter((item) => {
        if (!normalized) return true;
        if (supplierSearchMode === 'phone') {
          return [item.telephone, item.telephone2].some((phone) =>
            String(phone ?? '').toLowerCase().includes(normalized),
          );
        }
        return String(item.name ?? '').toLowerCase().includes(normalized);
      })
      .map((item) => ({
        id: item.id,
        name: item.name || '-',
        phone: item.telephone || '-',
        address: item.address || '-',
        subtitle: item.address || '',
      }));
  }, [supplierOptions, supplierSearchMode, supplierSearchQuery]);

  const handlePrint = useCallback(() => {
    openSupplierAktSverkaPrint({
      heading,
      dateFrom,
      dateTo,
      transactions: orderedTransactions,
      summary,
    });
  }, [dateFrom, dateTo, heading, orderedTransactions, summary]);

  return {
    navigate,
    supplierId,
    paths,
    supplier,
    loading,
    loadError,
    loadingReport,
    dateFrom,
    dateTo,
    summary,
    heading,
    orderedTransactions,
    isSupplierSearchOpen,
    supplierSearchQuery,
    supplierSearchMode,
    supplierSearchStatus,
    supplierSearchItems,
    setDateFrom,
    setDateTo,
    setIsSupplierSearchOpen,
    setSupplierSearchQuery,
    setSupplierSearchMode,
    handlePrint,
    retryLoad: async () => {
      setLoadError(null);
      if (supplierId) {
        setLoading(true);
        try {
          const item = await fetchSupplierById(apiBase, supplierId);
          setSupplier(item);
          if (!item) {
            setLoadError("Ta'minotchi topilmadi");
          }
        } catch {
          setSupplier(null);
          setLoadError("Ta'minotchi ma'lumotini yuklab bo'lmadi");
        } finally {
          setLoading(false);
        }
      }
      await loadReport();
    },
  };
}
