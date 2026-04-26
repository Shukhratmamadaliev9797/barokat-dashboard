import { useCallback, useEffect, useState } from 'react';
import type { CashFlowItem } from '../types/cash-flow.types';
import { deleteCashFlow, fetchCashFlows } from '../services/cash-flow.api';
import { paymentsApiBase } from '../services/cash-flow.api-base';
import { readFallbackUsdRate } from '../utils/cash-flow.utils';

type ToastLike = {
  success: (message: string) => void;
  error: (message: string) => void;
};

export function useCashFlowPage(params: { toast: ToastLike }) {
  const { toast } = params;
  const apiBase = paymentsApiBase();

  const [rows, setRows] = useState<CashFlowItem[]>([]);
  const [allRows, setAllRows] = useState<CashFlowItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [flowType, setFlowType] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selected, setSelected] = useState<CashFlowItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CashFlowItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [fallbackUsdRate, setFallbackUsdRate] = useState<number | null>(null);

  useEffect(() => {
    setFallbackUsdRate(readFallbackUsdRate());
  }, []);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchCashFlows(apiBase, {
        page: 1,
        limit: 200,
        dateFrom: dateFrom || undefined,
        dateTo: dateTo || undefined,
      });
      setAllRows(data.results);
    } catch (error) {
      setAllRows([]);
      setRows([]);
      toast.error(error instanceof Error ? error.message : "Ma'lumotni yuklab bo'lmadi");
    } finally {
      setIsLoading(false);
    }
  }, [apiBase, dateFrom, dateTo, toast]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!paymentMethod && !flowType) {
      setRows(allRows);
      return;
    }

    const filtered = allRows.filter((row) =>
      row.lines?.some((line) => {
        const paymentMatch = paymentMethod ? line.paymentMethod === paymentMethod : true;
        const flowMatch = flowType ? line.flowType === flowType : true;
        return paymentMatch && flowMatch;
      }),
    );
    setRows(filtered);
  }, [allRows, flowType, paymentMethod]);

  const resetFilters = useCallback(() => {
    setPaymentMethod('');
    setFlowType('');
    setDateFrom('');
    setDateTo('');
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget || isDeleting) return;
    setIsDeleting(true);
    try {
      await deleteCashFlow(apiBase, deleteTarget.id);
      setAllRows((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      setRows((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      if (selected?.id === deleteTarget.id) setSelected(null);
      toast.success("Kassa hujjati o'chirildi");
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "O'chirib bo'lmadi");
    } finally {
      setIsDeleting(false);
    }
  }, [apiBase, deleteTarget, isDeleting, selected?.id, toast]);

  return {
    apiBase,
    rows,
    isLoading,
    paymentMethod,
    setPaymentMethod,
    flowType,
    setFlowType,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    selected,
    setSelected,
    deleteTarget,
    setDeleteTarget,
    isDeleting,
    fallbackUsdRate,
    resetFilters,
    confirmDelete,
  };
}
