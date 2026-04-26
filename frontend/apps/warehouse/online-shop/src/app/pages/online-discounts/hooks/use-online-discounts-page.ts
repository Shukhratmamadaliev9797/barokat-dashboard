import { useEffect, useMemo, useState } from 'react';
import {
  fetchOnlineDiscounts,
  type OnlineDiscountRow,
  type OnlineDiscountType,
} from '../services/online-discounts.api';

export function useOnlineDiscountsPage() {
  const [rows, setRows] = useState<OnlineDiscountRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<OnlineDiscountType | ''>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>(
    'all',
  );

  const load = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const nextRows = await fetchOnlineDiscounts();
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
        row.bookVariantIds.join(' '),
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
