import { useEffect, useMemo, useState } from 'react';
import {
  clientsApiBase,
  fetchClientsList,
  type ClientItem,
} from '../../../services/clients.api';

export function useCustomerAktSverkaPage() {
  const apiBase = clientsApiBase();
  const [rows, setRows] = useState<ClientItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      const data = await fetchClientsList(apiBase);
      if (cancelled) return;
      setRows(data);
      setLoading(false);
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [apiBase]);

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return rows;
    return rows.filter((item) =>
      [item.name, item.surname, item.telephone, item.telephone2, item.address].some(
        (value) =>
          String(value ?? '')
            .toLowerCase()
            .includes(normalized),
      ),
    );
  }, [query, rows]);

  return {
    filteredRows,
    loading,
    query,
    setQuery,
  };
}
