import { useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { useToast, formatMoneyInputByCurrency, parseMoneyInputByCurrency } from '@frontend-nx2/ui';
import {
  createBranchPayment,
  deleteBranchPayment,
  fetchBranchBalance,
  updateBranchPayment,
} from '../../../../services/branches.api';
import { gatewayApiBase } from '../../../../services/branches.api.shared';
import type { BranchBalances, BranchPaymentRow, PaymentMethod } from '../types';
import { inputCurrencyByMethod, toBalances } from '../utils';

type UseBranchesPaymentsActionsParams = {
  branchById: Map<number, string>;
  setRows: Dispatch<SetStateAction<BranchPaymentRow[]>>;
};

export function useBranchesPaymentsActions({
  branchById,
  setRows,
}: UseBranchesPaymentsActionsParams) {
  const formatAmountInput = (raw: string, method: PaymentMethod): string => {
    const currency = inputCurrencyByMethod(method);
    return formatMoneyInputByCurrency(raw, currency, currency === 'USD' ? 2 : 0);
  };

  const toast = useToast();
  const toastRef = useRef(toast);
  toastRef.current = toast;
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [detailsRow, setDetailsRow] = useState<BranchPaymentRow | null>(null);
  const [confirmDeleteRow, setConfirmDeleteRow] = useState<BranchPaymentRow | null>(null);
  const [editingPaymentRow, setEditingPaymentRow] = useState<BranchPaymentRow | null>(null);
  const [branchSearchOpen, setBranchSearchOpen] = useState(false);
  const [isSavingPayment, setIsSavingPayment] = useState(false);
  const [deletingPaymentId, setDeletingPaymentId] = useState<number | null>(null);
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [branchId, setBranchId] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('som');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [userLabel, setUserLabel] = useState('-');
  const [usdRate, setUsdRate] = useState<number | null>(null);
  const [currentBalancesState, setCurrentBalancesState] = useState<BranchBalances>({ uzs: 0, usd: 0, card: 0 });
  const [branchFieldError, setBranchFieldError] = useState('');
  const [amountFieldError, setAmountFieldError] = useState('');

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const response = await fetch(`${gatewayApiBase()}/auth/me`, { credentials: 'include' });
        if (!response.ok) return;
        const payload = (await response.json().catch(() => null)) as { user?: Record<string, string>; username?: string } | null;
        if (cancelled || !payload) return;
        const user = (payload.user ?? payload) as Record<string, string>;
        const fullName = [user?.name, user?.surname].map((v) => String(v ?? '').trim()).filter(Boolean).join(' ');
        setUserLabel(fullName || String(user?.username ?? payload.username ?? '-').trim() || '-');
      } catch {
        return;
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isCreateOpen) return;
    let cancelled = false;
    const load = async () => {
      const base = String(import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api').trim().replace(/\/$/, '');
      try {
        const response = await fetch(`${base}/exchange-rates/current?baseCurrency=USD&quoteCurrency=UZS`, {
          credentials: 'include',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) return;
        const payload = (await response.json().catch(() => null)) as { rate?: string | number } | null;
        const parsed = Number(payload?.rate ?? 0);
        if (!cancelled) setUsdRate(Number.isFinite(parsed) && parsed > 0 ? parsed : null);
      } catch {
        if (!cancelled) setUsdRate(null);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [isCreateOpen]);

  useEffect(() => {
    if (!isCreateOpen || !branchId) {
      setCurrentBalancesState({ uzs: 0, usd: 0, card: 0 });
      return;
    }
    let cancelled = false;
    const load = async () => {
      setBalanceLoading(true);
      try {
        const data = await fetchBranchBalance(branchId);
        if (!cancelled) setCurrentBalancesState(toBalances(data?.rows ?? []));
      } catch {
        if (!cancelled) setCurrentBalancesState({ uzs: 0, usd: 0, card: 0 });
      } finally {
        if (!cancelled) setBalanceLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [branchId, isCreateOpen]);

  const selectedBranchName = branchById.get(branchId) ?? '';
  const parsedAmount = useMemo(
    () => parseMoneyInputByCurrency(String(amount ?? '')) || 0,
    [amount],
  );
  const currentBalances = useMemo(() => {
    const next = {
      uzs: Number(currentBalancesState.uzs ?? 0),
      usd: Number(currentBalancesState.usd ?? 0),
      card: Number(currentBalancesState.card ?? 0),
    };
    if (!editingPaymentRow) return next;
    if (editingPaymentRow.status !== 'active') return next;
    if (Number(editingPaymentRow.branchId) !== Number(branchId)) return next;

    const previousAmount = Number(editingPaymentRow.amount ?? 0);
    if (!Number.isFinite(previousAmount) || previousAmount <= 0) return next;

    if (editingPaymentRow.paymentMethod === 'dollar') next.usd += previousAmount;
    else if (editingPaymentRow.paymentMethod === 'karta')
      next.card += previousAmount;
    else next.uzs += previousAmount;
    return next;
  }, [branchId, currentBalancesState, editingPaymentRow]);
  const remainBalances = useMemo(() => {
    const safeAmount = Number.isFinite(parsedAmount) ? parsedAmount : 0;
    return {
      uzs: currentBalances.uzs - (paymentMethod === 'som' ? safeAmount : 0),
      usd: currentBalances.usd - (paymentMethod === 'dollar' ? safeAmount : 0),
      card: currentBalances.card - (paymentMethod === 'karta' ? safeAmount : 0),
    };
  }, [currentBalances, parsedAmount, paymentMethod]);
  const infoItems = [
    { label: 'Sana', value: new Date().toLocaleString('ru-RU') },
    { label: 'Foydalanuvchi', value: userLabel },
    { label: 'USD kursi', value: usdRate && Number.isFinite(usdRate) ? String(usdRate) : '-' },
  ];

  const resetForm = () => {
    setBranchId(0);
    setPaymentMethod('som');
    setAmount('');
    setNote('');
    setBranchFieldError('');
    setAmountFieldError('');
  };
  const closePaymentModal = () => { setIsCreateOpen(false); setEditingPaymentRow(null); resetForm(); };
  const openCreateModal = () => { setEditingPaymentRow(null); setIsCreateOpen(true); };
  const openEditModal = (row: BranchPaymentRow, withCloseDetails = false) => {
    setEditingPaymentRow(row); setBranchId(row.branchId); setPaymentMethod(row.paymentMethod);
    setAmount(formatAmountInput(String(row.amount ?? ''), row.paymentMethod)); setNote(row.note || '');
    if (withCloseDetails) setDetailsRow(null); setIsCreateOpen(true);
  };

  const onPaymentMethodChange = (value: PaymentMethod) => {
    setPaymentMethod(value);
    if (amountFieldError) setAmountFieldError('');
    if (amount) setAmount(formatAmountInput(amount, value));
  };

  const savePayment = async () => {
    if (isSavingPayment) return;
    const parsed = parseMoneyInputByCurrency(String(amount ?? '')) || 0;
    setBranchFieldError('');
    setAmountFieldError('');
    let hasValidationError = false;
    if (!branchId) {
      setBranchFieldError('Fillial tanlang');
      hasValidationError = true;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setAmountFieldError("Summani to'g'ri kiriting");
      hasValidationError = true;
    }
    if (hasValidationError) return;
    if (paymentMethod === 'dollar' && (!usdRate || usdRate <= 0)) return toastRef.current.error('Dollar to‘lovi uchun kurs topilmadi');
    try {
      setIsSavingPayment(true);
      const payload = { branchId, paymentType: paymentMethod === 'dollar' ? 'DOLLAR' : paymentMethod === 'karta' ? 'KARTA' : 'SOM', amount: parsed, exchangeRate: paymentMethod === 'dollar' ? (usdRate ?? undefined) : undefined, transactionDate: editingPaymentRow?.date || new Date().toISOString(), notes: note.trim() || undefined } as const;
      const saved = editingPaymentRow ? await updateBranchPayment(editingPaymentRow.id, payload) : await createBranchPayment(payload);
      const fullName = [saved.createdBy?.name, saved.createdBy?.surname]
        .map((value) => String(value ?? '').trim())
        .filter(Boolean)
        .join(' ');
      const createdByName =
        String(saved.createdByName ?? '').trim() ||
        fullName ||
        String(saved.createdBy?.username ?? '').trim() ||
        String(saved.createdByUsername ?? '').trim() ||
        userLabel ||
        null;
      setRows((prev) => [{ id: saved.id, documentNumber: saved.documentNumber ?? null, createdByName, branchId: saved.branchId, branchName: saved.branchName || branchById.get(saved.branchId) || `Filial #${saved.branchId}`, paymentMethod: saved.paymentType === 'DOLLAR' ? 'dollar' : saved.paymentType === 'KARTA' ? 'karta' : 'som', amount: Number(saved.amount ?? 0), date: saved.transactionDate, note: saved.notes ?? '', status: saved.status === 'cancelled' ? 'cancelled' : 'active' }, ...prev.filter((item) => item.id !== (editingPaymentRow?.id ?? 0))]);
      toastRef.current.success(editingPaymentRow ? "To'lov tahrirlandi" : "To'lov qo'shildi");
      closePaymentModal();
    } catch {
      toastRef.current.error(editingPaymentRow ? "To'lovni tahrirlab bo'lmadi. Qayta urinib ko'ring." : "To'lovni saqlab bo'lmadi. Qayta urinib ko'ring.");
    } finally {
      setIsSavingPayment(false);
    }
  };

  const confirmDelete = async () => {
    if (!confirmDeleteRow || deletingPaymentId !== null) return;
    setDeletingPaymentId(confirmDeleteRow.id);
    try {
      await deleteBranchPayment(confirmDeleteRow.id);
      setRows((prev) => prev.filter((item) => item.id !== confirmDeleteRow.id));
      toastRef.current.success("To'lov o'chirildi");
      setConfirmDeleteRow(null);
    } catch {
      toastRef.current.error("To'lovni o'chirib bo'lmadi. Qayta urinib ko'ring.");
    } finally {
      setDeletingPaymentId(null);
    }
  };

  return {
    isCreateOpen, setIsCreateOpen, detailsRow, setDetailsRow, confirmDeleteRow, setConfirmDeleteRow, editingPaymentRow, branchSearchOpen, setBranchSearchOpen,
    isSavingPayment, deletingPaymentId, balanceLoading, branchId, setBranchId: (nextId: number) => {
      if (branchFieldError) setBranchFieldError('');
      setBranchId(nextId);
    }, paymentMethod, setPaymentMethod: onPaymentMethodChange, amount, setAmount: (nextAmount: string) => {
      if (amountFieldError) setAmountFieldError('');
      setAmount(nextAmount);
    }, note, setNote,
    branchFieldError, amountFieldError,
    selectedBranchName, currentBalances, remainBalances, infoItems, openCreateModal, openEditModal, closePaymentModal, savePayment, confirmDelete, resetForm,
  };
}
