import { useEffect, useMemo, useState } from 'react';
import {
  fetchSuppliersList,
  type SupplierItem,
} from '../services/suppliers.api';

export function useSuppliersPage(apiBase: string) {
  const [query, setQuery] = useState('');
  const [rows, setRows] = useState<SupplierItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      setRows(await fetchSuppliersList(apiBase));
    } catch {
      setRows([]);
      setLoadError("Ta'minotchilar ro'yxatini yuklab bo'lmadi");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [apiBase]);

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return rows;
    return rows.filter((item) =>
      [item.name, item.telephone, item.telephone2, item.address].some((value) =>
        String(value ?? '')
          .toLowerCase()
          .includes(normalized),
      ),
    );
  }, [query, rows]);

  return {
    query,
    setQuery,
    rows: filteredRows,
    loading,
    loadError,
    reload: load,
    retryLoad: load,
  };
}
