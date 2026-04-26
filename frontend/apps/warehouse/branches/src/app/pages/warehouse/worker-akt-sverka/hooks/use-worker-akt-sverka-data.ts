import { useEffect, useState } from 'react';
import type { WorkerItem } from '../types';
import { gatewayApiBase, toArray } from '../utils';

export function useWorkerAktSverkaData() {
  const [rows, setRows] = useState<WorkerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      const params = new URLSearchParams({
        page: '1',
        take: '200',
      });
      if (query.trim()) params.set('q', query.trim());

      const response = await fetch(
        `${gatewayApiBase()}/worker-akt-sverka/workers?${params.toString()}`,
        { credentials: 'include' },
      ).catch(() => null);

      if (!response?.ok) {
        if (!cancelled) {
          setRows([]);
          setLoading(false);
        }
        return;
      }

      const payload = await response.json().catch(() => null);
      if (cancelled) return;
      setRows(toArray<WorkerItem>(payload));
      setLoading(false);
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [query]);

  return {
    rows,
    loading,
    query,
    setQuery,
  };
}

