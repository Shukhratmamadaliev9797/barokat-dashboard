import { useEffect, useMemo, useState } from 'react';
import {
  createCashFlow,
  fetchCashFlowOne,
  updateCashFlow,
} from '../../cash-flow/services/cash-flow.api';
import { paymentsApiBase } from '../../cash-flow/services/cash-flow.api-base';
import type { CashFlowLine } from '../types/cash-flow-create.types';
import {
  createEmptyLine,
  formatAmountByPaymentType,
  parseAmount,
  toPaymentMethod,
} from '../utils/cash-flow-create.utils';

type Params = {
  editId: number;
  isEditMode: boolean;
  toast: { error: (message: string) => void; success: (message: string) => void };
  navigate: (path: string) => void;
};

export function useCashFlowCreatePage({
  editId,
  isEditMode,
  toast,
  navigate,
}: Params) {
  const apiBase = paymentsApiBase();
  const [usdRate, setUsdRate] = useState<string>('-');
  const [documentDateIso, setDocumentDateIso] = useState<string>(() => new Date().toISOString());
  const [rows, setRows] = useState<CashFlowLine[]>([createEmptyLine(1)]);
  const [isSaving, setIsSaving] = useState(false);
  const [isHydrating, setIsHydrating] = useState(false);

  useEffect(() => {
    const saved =
      window.localStorage.getItem('exchange_rate_usd_uzs') ??
      window.localStorage.getItem('suppliers_incoming_usd_rate') ??
      '';
    const parsed = Number(String(saved).replace(',', '.'));
    if (Number.isFinite(parsed) && parsed > 0) {
      setUsdRate(
        parsed.toLocaleString('ru-RU', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 4,
        }),
      );
      return;
    }
    setUsdRate('-');
  }, []);

  useEffect(() => {
    if (!isEditMode) return;
    let mounted = true;
    setIsHydrating(true);

    void (async () => {
      try {
        const doc = await fetchCashFlowOne(apiBase, editId);
        if (!mounted) return;
        const mapped = (doc.lines ?? []).map((line, index) => ({
          id: index + 1,
          action: line.action ?? '',
          paymentType:
            line.paymentMethod === 'CASH_USD'
              ? 'Dollar'
              : line.paymentMethod === 'CARD'
                ? 'Karta'
                : "So'm",
          flowType: line.flowType === 'KIRIM' ? 'Kirim' : 'Chiqim',
          amount: formatAmountByPaymentType(
            String(line.amount ?? ''),
            line.paymentMethod === 'CASH_USD'
              ? 'Dollar'
              : line.paymentMethod === 'CARD'
                ? 'Karta'
                : "So'm",
          ),
          note: line.note ?? '',
        }));

        setRows(mapped.length > 0 ? mapped : [createEmptyLine(1)]);
        setDocumentDateIso(
          doc.documentDate && !Number.isNaN(new Date(doc.documentDate).getTime())
            ? new Date(doc.documentDate).toISOString()
            : new Date().toISOString(),
        );
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : 'Tahrirlash ma`lumoti yuklanmadi',
        );
      } finally {
        if (mounted) setIsHydrating(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [apiBase, editId, isEditMode, toast]);

  const currentDateLabel = useMemo(() => {
    const parsed = new Date(documentDateIso);
    if (Number.isNaN(parsed.getTime())) return new Date().toLocaleString('uz-UZ');
    return parsed.toLocaleString('uz-UZ');
  }, [documentDateIso]);

  const addRow = () => {
    setRows((prev) => {
      const nextId = prev.reduce((max, row) => Math.max(max, row.id), 0) + 1;
      return [...prev, createEmptyLine(nextId)];
    });
  };

  const removeRow = (id: number) => {
    setRows((prev) => {
      const next = prev.filter((row) => row.id !== id);
      return next.length ? next : [createEmptyLine(1)];
    });
  };

  const updateRow = (id: number, field: keyof Omit<CashFlowLine, 'id'>, value: string) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (field === 'amount') {
          return { ...row, amount: formatAmountByPaymentType(value, row.paymentType) };
        }
        if (field === 'paymentType') {
          const normalizedAmount = formatAmountByPaymentType(row.amount, value);
          return { ...row, paymentType: value, amount: normalizedAmount };
        }
        return { ...row, [field]: value };
      }),
    );
  };

  const save = async () => {
    if (isSaving) return;

    const normalizedRows = rows
      .map((row) => ({
        action: row.action.trim(),
        paymentType: row.paymentType,
        flowType: row.flowType,
        amount: parseAmount(row.amount),
        note: row.note.trim(),
      }))
      .filter((row) => row.action || row.amount > 0 || row.note);

    if (normalizedRows.length === 0) return toast.error('Kamida bitta qator kiriting');
    if (normalizedRows.find((row) => !row.action))
      return toast.error("Amal maydoni bo'sh bo'lmasligi kerak");
    if (normalizedRows.find((row) => !Number.isFinite(row.amount) || row.amount <= 0))
      return toast.error("Summa 0 dan katta bo'lishi kerak");

    setIsSaving(true);
    try {
      const payload = {
        documentDate: documentDateIso,
        lines: normalizedRows.map((row) => ({
          action: row.action,
          paymentMethod: toPaymentMethod(row.paymentType),
          flowType: row.flowType === 'Kirim' ? 'KIRIM' : 'CHIQIM',
          amount: row.amount,
          note: row.note || undefined,
        })),
      };

      if (isEditMode) await updateCashFlow(apiBase, editId, payload);
      else await createCashFlow(apiBase, payload);

      toast.success(isEditMode ? 'Kassa hujjati tahrirlandi' : 'Kassa hujjati muvaffaqiyatli saqlandi');
      navigate('/main-warehouse/payments/cash-flow');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Saqlab bo'lmadi");
    } finally {
      setIsSaving(false);
    }
  };

  return {
    usdRate,
    rows,
    isSaving,
    isHydrating,
    currentDateLabel,
    addRow,
    removeRow,
    updateRow,
    save,
  };
}
