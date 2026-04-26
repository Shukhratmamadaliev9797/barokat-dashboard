import { useEffect, useMemo, useState } from 'react';
import {
  clientsApiBase,
  fetchClientReconciliation,
  fetchClientsList,
  type ClientItem,
} from '../../../services/clients.api';
import type { CustomerTurnoverRow } from '../types/customer-turnover.types';
import { toYmdLocal } from '../utils/customer-turnover.utils';

export function useCustomerTurnoverPage() {
  const apiBase = clientsApiBase();
  const [query, setQuery] = useState('');
  const [dateFrom, setDateFrom] = useState(() => {
    const today = new Date();
    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(today.getDate() - 6);
    return toYmdLocal(lastWeekStart);
  });
  const [dateTo, setDateTo] = useState(() => toYmdLocal(new Date()));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [clients, setClients] = useState<ClientItem[]>([]);
  const [turnoverByClientId, setTurnoverByClientId] = useState<Record<number, number>>(
    {},
  );

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const clientRows = await fetchClientsList(apiBase);
        if (cancelled) return;
        setClients(clientRows);

        const turnoverEntries = await Promise.all(
          clientRows.map(async (client) => {
            const reconciliation = await fetchClientReconciliation(
              apiBase,
              client.id,
              { dateFrom: dateFrom || undefined, dateTo: dateTo || undefined },
            ).catch(() => null);

            const totalTurnover = (reconciliation?.rows ?? []).reduce(
              (sum, row) =>
                sum + Number(row.debitInUzs ?? 0) + Number(row.creditInUzs ?? 0),
              0,
            );
            return [client.id, Number.isFinite(totalTurnover) ? totalTurnover : 0] as const;
          }),
        );

        if (cancelled) return;
        setTurnoverByClientId(Object.fromEntries(turnoverEntries));
      } catch {
        if (cancelled) return;
        setClients([]);
        setTurnoverByClientId({});
        setError("Xaridor oboroti ma'lumotini yuklab bo'lmadi");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [apiBase, dateFrom, dateTo]);

  const rows = useMemo<CustomerTurnoverRow[]>(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return clients
      .map((client) => {
        const fullName = `${client.name ?? ''} ${client.surname ?? ''}`.trim() || '-';
        const phone = client.telephone || client.telephone2 || '-';
        return {
          id: client.id,
          fullName,
          phone,
          totalTurnover: turnoverByClientId[client.id] ?? 0,
        };
      })
      .filter((row) =>
        !normalizedQuery
          ? true
          : `${row.fullName} ${row.phone}`.toLowerCase().includes(normalizedQuery),
      );
  }, [clients, query, turnoverByClientId]);

  return {
    dateFrom,
    dateTo,
    error,
    loading,
    query,
    rows,
    setDateFrom,
    setDateTo,
    setQuery,
  };
}

