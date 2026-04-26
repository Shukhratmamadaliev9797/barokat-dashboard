import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import {
  deleteExchangeRateById,
  fetchCurrentExchangeRate,
  fetchExchangeRateHistory,
  updateCurrentExchangeRate,
  type ExchangeRateItem,
} from '../../../services/exchange-rates.api';
import {
  filterUsdToUzsRows,
  formatRateInput,
  parseRate,
} from '../utils';

export function useExchangeRatesPage() {
  const toast = useToast();
  const [rateInput, setRateInput] = useState('');
  const [rows, setRows] = useState<ExchangeRateItem[]>([]);
  const [rateQuery, setRateQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const [current, history] = await Promise.all([
        fetchCurrentExchangeRate(),
        fetchExchangeRateHistory({ page: 1, limit: 100 }),
      ]);

      if (current) {
        setRateInput(formatRateInput(String(current.rate)));
      }

      setRows(history);
    } catch {
      setRows([]);
      toast.error("Valyuta kurslarini yuklab bo'lmadi.");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    void load();
  }, [load]);

  const filteredRows = useMemo(() => {
    return filterUsdToUzsRows({
      rows,
      rateQuery,
      dateFrom,
      dateTo,
    });
  }, [dateFrom, dateTo, rateQuery, rows]);

  const onUpdate = useCallback(async () => {
    const rate = parseRate(rateInput);

    if (rate <= 0) {
      toast.error("To'g'ri kurs kiriting (masalan: 12650.25).");
      return;
    }

    setSaving(true);

    try {
      const updated = await updateCurrentExchangeRate(rate);

      if (!updated) {
        toast.error("Valyuta kursini yangilab bo'lmadi.");
        return;
      }

      toast.success(`USD/UZS kursi yangilandi: ${updated.rate}`);
      const history = await fetchExchangeRateHistory({ page: 1, limit: 100 });
      setRows(history);
      setRateInput(formatRateInput(String(updated.rate)));
      setIsCreateOpen(false);
    } catch {
      toast.error("Valyuta kursini yangilab bo'lmadi.");
    } finally {
      setSaving(false);
    }
  }, [rateInput, toast]);

  const onDelete = useCallback(
    async (id: number) => {
      const deleted = await deleteExchangeRateById(id);

      if (!deleted) {
        toast.error("Valyuta kursini o'chirib bo'lmadi.");
        return;
      }

      toast.success("Valyuta kursi o'chirildi.");
      await load();
    },
    [load, toast],
  );

  const openCreateModal = useCallback(() => {
    setRateInput('');
    setIsCreateOpen(true);
  }, []);

  const openEditModal = useCallback(
    (row: ExchangeRateItem) => {
      setRateInput(formatRateInput(String(row.rate ?? '')));
      setIsCreateOpen(true);
    },
    [],
  );

  const resetFilters = useCallback(() => {
    setRateQuery('');
    setDateFrom('');
    setDateTo('');
  }, []);

  return {
    rateInput,
    setRateInput,
    rateQuery,
    setRateQuery,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    loading,
    saving,
    isCreateOpen,
    setIsCreateOpen,
    filteredRows,
    onUpdate,
    onDelete,
    openCreateModal,
    openEditModal,
    resetFilters,
  };
}
