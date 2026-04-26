import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import {
  type ClientDetailsResponse,
  type ClientRow,
  gatewayApiBase,
  getTotals,
} from '../utils';

type UseOnlineAktSverkaPageParams = {
  clientId?: string;
};

export function useOnlineAktSverkaPage({
  clientId,
}: UseOnlineAktSverkaPageParams) {
  const toast = useToast();

  const detailsMode = Number.isInteger(Number(clientId)) && Number(clientId) > 0;
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [clients, setClients] = useState<ClientRow[]>([]);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [details, setDetails] = useState<ClientDetailsResponse | null>(null);

  const loadClients = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());

      const response = await fetch(
        `${gatewayApiBase()}/online-akt-sverka/clients${params.toString() ? `?${params.toString()}` : ''}`,
        { credentials: 'include' },
      );

      if (!response.ok) throw new Error('load_failed');
      const payload = (await response.json().catch(() => [])) as ClientRow[];
      setClients(Array.isArray(payload) ? payload : []);
    } catch {
      toast.error("Onlayn akt-sverka ro'yxatini yuklab bo'lmadi.");
      setClients([]);
    } finally {
      setLoading(false);
    }
  }, [search, toast]);

  const loadDetails = useCallback(async () => {
    const id = Number(clientId ?? 0);
    if (!Number.isInteger(id) || id <= 0) return;

    setLoading(true);

    try {
      const params = new URLSearchParams();
      if (dateFrom) params.set('dateFrom', dateFrom);
      if (dateTo) params.set('dateTo', dateTo);

      const response = await fetch(
        `${gatewayApiBase()}/online-akt-sverka/clients/${id}${params.toString() ? `?${params.toString()}` : ''}`,
        { credentials: 'include' },
      );

      if (!response.ok) throw new Error('load_failed');
      const payload = (await response.json().catch(() => null)) as ClientDetailsResponse | null;
      setDetails(payload);
    } catch {
      toast.error("Onlayn akt-sverka ma'lumotini yuklab bo'lmadi.");
      setDetails(null);
    } finally {
      setLoading(false);
    }
  }, [clientId, dateFrom, dateTo, toast]);

  useEffect(() => {
    if (detailsMode) void loadDetails();
    else void loadClients();
  }, [clientId, dateFrom, dateTo, detailsMode, loadClients, loadDetails]);

  const totals = useMemo(
    () => getTotals(details?.transactions ?? []),
    [details?.transactions],
  );

  const resetSearch = useCallback(() => {
    setSearch('');
    void loadClients();
  }, [loadClients]);

  const clearDateFilters = useCallback(() => {
    setDateFrom('');
    setDateTo('');
  }, []);

  return {
    detailsMode,
    search,
    setSearch,
    loading,
    clients,
    loadClients,
    resetSearch,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    clearDateFilters,
    details,
    totals,
  };
}
