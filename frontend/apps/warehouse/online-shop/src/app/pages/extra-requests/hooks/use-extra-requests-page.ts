import { useCallback, useEffect, useMemo, useState } from 'react';

type ContactStatus = 'new' | 'read' | 'closed';

type BackendContactMessage = {
  id: number;
  customerName?: string | null;
  telephone?: string | null;
  email?: string | null;
  message?: string | null;
  status?: ContactStatus;
  createdAt?: string;
};

export type ContactMessageRow = {
  id: number;
  customerName: string;
  telephone: string;
  email: string;
  contact: string;
  message: string;
  status: ContactStatus;
  createdAt: string;
};

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }
  return [];
}

function mapRow(item: BackendContactMessage): ContactMessageRow {
  const telephone = item.telephone?.trim() || '-';
  const email = item.email?.trim() || '-';
  return {
    id: Number(item.id),
    customerName: item.customerName?.trim() || '-',
    telephone,
    email,
    contact: telephone !== '-' ? telephone : email,
    message: item.message?.trim() || '-',
    status: item.status ?? 'new',
    createdAt: item.createdAt ?? new Date().toISOString(),
  };
}

export function useExtraRequestsPage() {
  const [rows, setRows] = useState<ContactMessageRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | ContactStatus>('all');

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);

    try {
      const response = await fetch(
        `${gatewayApiBase()}/online-contact-messages?take=100&skip=0`,
        {
          credentials: 'include',
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const payload = await response.json().catch(() => null);
      setRows(toArray<BackendContactMessage>(payload).map(mapRow));
    } catch {
      setRows([]);
      setLoadError("Qo'shimcha so'rovlar ro'yxatini yuklab bo'lmadi");
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsRead = useCallback(
    async (id: number): Promise<void> => {
      const target = rows.find((row) => row.id === id);
      if (!target || target.status !== 'new') return;

      try {
        const response = await fetch(
          `${gatewayApiBase()}/online-contact-messages/${id}/status`,
          {
            method: 'POST',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({ status: 'read' }),
          },
        );

        if (!response.ok) return;

        setRows((prev) =>
          prev.map((row) => (row.id === id ? { ...row, status: 'read' } : row)),
        );
      } catch {
        // no-op
      }
    },
    [rows],
  );

  useEffect(() => {
    void load();
  }, [load]);

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('uz-UZ');

    return rows.filter((row) => {
      if (status !== 'all' && row.status !== status) return false;
      if (!normalized) return true;
      return (
        String(row.id).includes(normalized) ||
        row.customerName.toLocaleLowerCase('uz-UZ').includes(normalized) ||
        row.contact.toLocaleLowerCase('uz-UZ').includes(normalized) ||
        row.message.toLocaleLowerCase('uz-UZ').includes(normalized)
      );
    });
  }, [rows, query, status]);

  const findById = useCallback(
    (id: number) => rows.find((row) => row.id === id) ?? null,
    [rows],
  );

  return {
    rows: filteredRows,
    loading,
    loadError,
    query,
    status,
    setQuery,
    setStatus,
    reload: load,
    retryLoad: load,
    markAsRead,
    findById,
  };
}
