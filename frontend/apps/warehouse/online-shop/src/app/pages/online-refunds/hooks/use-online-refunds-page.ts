import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  OnlineRefundRow,
  RefundFilterTab,
  RefundStatus,
} from '../types/online-refunds.types';
import {
  fetchOnlineRefundRows,
  processOnlineRefundRow,
} from '../services/online-refunds.api';

export function useOnlineRefundsPage() {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const [district, setDistrict] = useState('');
  const [activeTab, setActiveTab] = useState<RefundFilterTab>('requested');
  const [rows, setRows] = useState<OnlineRefundRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      setRows(await fetchOnlineRefundRows());
    } catch {
      setRows([]);
      setLoadError("Qaytarish so'rovlarini yuklab bo'lmadi");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const processRefund = useCallback(
    async (row: OnlineRefundRow, targetStatus: RefundStatus): Promise<boolean> => {
      setActionLoadingId(row.refundId);
      try {
        await processOnlineRefundRow(row, targetStatus);
        await load();
        return true;
      } catch {
        return false;
      } finally {
        setActionLoadingId(null);
      }
    },
    [load],
  );

  const regionOptions = useMemo(
    () =>
      Array.from(new Set(rows.map((row) => row.region).filter(Boolean))).sort(
        (a, b) => a.localeCompare(b, 'uz'),
      ),
    [rows],
  );

  const districtOptions = useMemo(() => {
    const sourceRows = region ? rows.filter((row) => row.region === region) : rows;
    return Array.from(
      new Set(sourceRows.map((row) => row.district).filter(Boolean)),
    ).sort((a, b) => a.localeCompare(b, 'uz'));
  }, [region, rows]);

  const filteredRows = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('uz-UZ');

    return rows.filter((row) => {
      if (row.refundStatus !== activeTab) return false;
      if (region && row.region !== region) return false;
      if (district && row.district !== district) return false;
      if (!normalizedSearch) return true;

      return (
        row.orderNumber.toLocaleLowerCase('uz-UZ').includes(normalizedSearch) ||
        row.customerName.toLocaleLowerCase('uz-UZ').includes(normalizedSearch) ||
        row.phone.toLocaleLowerCase('uz-UZ').includes(normalizedSearch) ||
        row.reason.toLocaleLowerCase('uz-UZ').includes(normalizedSearch)
      );
    });
  }, [activeTab, district, region, rows, search]);

  const counts = useMemo(
    () => ({
      requested: rows.filter((row) => row.refundStatus === 'requested').length,
      approved: rows.filter((row) => row.refundStatus === 'approved').length,
      received: rows.filter((row) => row.refundStatus === 'received').length,
      paid: rows.filter((row) => row.refundStatus === 'paid').length,
      cancelled: rows.filter((row) => row.refundStatus === 'cancelled').length,
    }),
    [rows],
  );

  return {
    search,
    region,
    district,
    activeTab,
    rows: filteredRows,
    loading,
    loadError,
    counts,
    actionLoadingId,
    regionOptions,
    districtOptions,
    setSearch,
    setDistrict,
    setActiveTab,
    updateRegion: (nextRegion: string) => {
      setRegion(nextRegion);
      setDistrict('');
    },
    reload: load,
    retryLoad: load,
    processRefund,
  };
}
