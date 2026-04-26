import { useEffect, useMemo, useState } from 'react';
import {
  fetchOnlineCoupons,
  type OnlineCouponRow,
  type OnlineCouponType,
} from '../services/online-coupons.api';

export function useOnlineCouponsPage() {
  const [rows, setRows] = useState<OnlineCouponRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<OnlineCouponType | ''>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>(
    'all',
  );

  const load = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const nextRows = await fetchOnlineCoupons();
      setRows(nextRows);
    } catch (error) {
      setRows([]);
      setLoadError(error instanceof Error ? error.message : 'Yuklab bo`lmadi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const filteredRows = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return rows.filter((row) => {
      if (typeFilter && row.discountType !== typeFilter) return false;
      const activeNow = row.isActiveNow;
      if (statusFilter === 'active' && !activeNow) return false;
      if (statusFilter === 'inactive' && activeNow) return false;

      if (!normalizedSearch) return true;
      const haystack = [
        row.id,
        row.code,
        row.normalizedCode,
        row.name ?? '',
        row.discountType,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedSearch);
    });
  }, [rows, search, statusFilter, typeFilter]);

  return {
    rows,
    filteredRows,
    loading,
    loadError,
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    statusFilter,
    setStatusFilter,
    load,
    retryLoad: () => void load(),
  };
}
