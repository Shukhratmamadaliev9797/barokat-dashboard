import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchOnlineOrders } from '../services/online-orders.api';
import type {
  OnlineOrderRow,
  OrderStatusFilterTab,
} from '../types/online-orders.types';

export function useOnlineOrdersPage() {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const [district, setDistrict] = useState('');
  const [activeTab, setActiveTab] = useState<OrderStatusFilterTab>('paid');
  const [rows, setRows] = useState<OnlineOrderRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setLoadError(null);

    try {
      const data = await fetchOnlineOrders();
      setRows(data);
    } catch {
      setRows([]);
      setLoadError("Buyurtmalarni yuklab bo'lmadi");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const regionOptions = useMemo(
    () =>
      Array.from(new Set(rows.map((row) => row.region).filter(Boolean))).sort(
        (a, b) => a.localeCompare(b, 'uz'),
      ),
    [rows],
  );

  const districtOptions = useMemo(() => {
    const sourceRows = region
      ? rows.filter((row) => row.region === region)
      : rows;
    return Array.from(
      new Set(sourceRows.map((row) => row.district).filter(Boolean)),
    ).sort((a, b) => a.localeCompare(b, 'uz'));
  }, [region, rows]);

  const filteredRows = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('uz-UZ');

    return rows.filter((row) => {
      if ((row.statusCode ?? 'created') !== activeTab) return false;
      if (region && row.region !== region) return false;
      if (district && row.district !== district) return false;
      if (!normalizedSearch) return true;

      return (
        row.documentNumber
          .toLocaleLowerCase('uz-UZ')
          .includes(normalizedSearch) ||
        row.customer.toLocaleLowerCase('uz-UZ').includes(normalizedSearch) ||
        row.address.toLocaleLowerCase('uz-UZ').includes(normalizedSearch)
      );
    });
  }, [activeTab, district, region, rows, search]);

  const updateRegion = (nextRegion: string) => {
    setRegion(nextRegion);
    setDistrict('');
  };

  return {
    search,
    region,
    district,
    activeTab,
    regionOptions,
    districtOptions,
    filteredRows,
    loading,
    loadError,
    setSearch,
    updateRegion,
    setDistrict,
    setActiveTab,
    reload,
    retryLoad: reload,
  };
}
