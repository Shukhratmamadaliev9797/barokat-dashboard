import { useEffect, useMemo, useState } from 'react';
import {
  fetchClientsList,
  type ClientItem,
} from '../../../services/clients.api';

export function useClientsPage(apiBase: string) {
  const [query, setQuery] = useState('');
  const [rows, setRows] = useState<ClientItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      setRows(await fetchClientsList(apiBase, { strict: true }));
    } catch (error) {
      setRows([]);
      setLoadError(
        error instanceof Error && error.message.trim()
          ? error.message
          : "Xaridorlar ro'yxatini yuklab bo'lmadi",
      );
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
      [
        item.name,
        item.surname,
        item.telephone,
        item.telephone2,
        item.address,
        item.assignedUserName,
      ].some((value) =>
        String(value ?? '')
          .toLowerCase()
          .includes(normalized),
      ),
    );
  }, [query, rows]);

  return { query, setQuery, rows: filteredRows, loading, loadError, reload: load };
}
