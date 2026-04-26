import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  fetchSuppliersList,
  supplierApiBase,
} from '../../suppliers/services/suppliers.api';
import type { SupplierItem } from '../types';
import { resolveSupplierAktSverkaPaths } from '../utils';

export function useSupplierAktSverkaPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const apiBase = supplierApiBase();
  const [rows, setRows] = useState<SupplierItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const paths = useMemo(
    () => resolveSupplierAktSverkaPaths(location.pathname),
    [location.pathname],
  );

  const load = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await fetchSuppliersList(apiBase);
      setRows(data);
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
    navigate,
    rows: filteredRows,
    loading,
    loadError,
    retryLoad: load,
    query,
    paths,
    setQuery,
  };
}
