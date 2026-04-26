import { useEffect, useMemo, useState } from 'react';
import {
  fetchProductAktSverkaList,
  type ProductAktSverkaListRow,
} from '../services/product-akt-sverka.api';
import { kindLabel, type KindFilter } from '../utils/product-akt-sverka-list.utils';

export function useProductAktSverkaListPage() {
  const [rows, setRows] = useState<ProductAktSverkaListRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<KindFilter>('all');

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      const data = await fetchProductAktSverkaList();
      if (cancelled) return;
      setRows(data);
      setLoading(false);
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (kindFilter !== 'all' && row.itemType !== kindFilter) return false;
      if (!normalizedQuery) return true;
      return [row.title, row.code, kindLabel(row.itemType)].some((value) =>
        String(value).toLowerCase().includes(normalizedQuery),
      );
    });
  }, [kindFilter, query, rows]);

  return {
    rows: filteredRows,
    loading,
    query,
    setQuery,
    kindFilter,
    setKindFilter,
  };
}
