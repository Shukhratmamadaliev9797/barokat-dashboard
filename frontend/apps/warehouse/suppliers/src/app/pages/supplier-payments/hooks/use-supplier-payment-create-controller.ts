import { useEffect, useMemo, useState } from 'react';
import { useToast, type SupplierSearchItem, type SupplierSearchMode } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import {
  createSupplierPayment,
  updateSupplierPayment,
  type SupplierItem,
  type SupplierPaymentListItem,
} from '../../suppliers/services/suppliers.api';
import { useSupplierPaymentAmounts } from './use-supplier-payment-amounts';
import { useSupplierPaymentInfo } from './use-supplier-payment-info';
import { useSupplierPaymentRate } from './use-supplier-payment-rate';
import type {
  SupplierPaymentsDirection,
  SupplierPaymentsTextKeyPrefix,
} from '../types';
import { resolveSupplierPaymentType } from '../utils';

type Params = {
  isOpen: boolean;
  apiBase: string;
  suppliers: SupplierItem[];
  currentUser?: unknown;
  textKeyPrefix: SupplierPaymentsTextKeyPrefix;
  transactionDirection: SupplierPaymentsDirection;
  presetSupplierId?: number;
  lockSupplier?: boolean;
  editingPaymentRow?: SupplierPaymentListItem | null;
  onClose: () => void;
  onCreated: (item: SupplierPaymentListItem) => void;
};

export function useSupplierPaymentCreateController({
  isOpen,
  apiBase,
  suppliers,
  currentUser,
  textKeyPrefix,
  transactionDirection,
  presetSupplierId,
  lockSupplier,
  editingPaymentRow,
  onClose,
  onCreated,
}: Params) {
  const { t } = useTranslation();
  const toast = useToast();
  const [selectedSupplierId, setSelectedSupplierId] = useState(
    presetSupplierId ?? 0,
  );
  const [supplierSearchOpen, setSupplierSearchOpen] = useState(false);
  const [supplierSearchQuery, setSupplierSearchQuery] = useState('');
  const [supplierSearchMode, setSupplierSearchMode] =
    useState<SupplierSearchMode>('name');

  const { currentDate, currentUserName } = useSupplierPaymentInfo(currentUser);
  const { usdRate, formattedUsdRate } = useSupplierPaymentRate(apiBase, isOpen);
  const selectedSupplier = useMemo(
    () => suppliers.find((item) => item.id === selectedSupplierId) ?? null,
    [selectedSupplierId, suppliers],
  );
  const balancesForCalculation = useMemo(() => {
    const base = selectedSupplier?.balances ?? { uzs: 0, usd: 0, card: 0 };
    const next = {
      uzs: Number(base.uzs ?? 0),
      usd: Number(base.usd ?? 0),
      card: Number(base.card ?? 0),
    };

    if (!editingPaymentRow) return next;
    if (!selectedSupplierId) return next;
    if (Number(selectedSupplierId) !== Number(editingPaymentRow.supplierId)) {
      return next;
    }

    const oldAmount = Number(editingPaymentRow.amount ?? 0);
    if (!Number.isFinite(oldAmount) || oldAmount <= 0) return next;

    const sign = editingPaymentRow.direction === 'DEBIT' ? 1 : -1;
    if (editingPaymentRow.currency === 'USD') {
      next.usd -= oldAmount * sign;
    } else if (editingPaymentRow.currency === 'CARD') {
      next.card -= oldAmount * sign;
    } else {
      next.uzs -= oldAmount * sign;
    }

    return next;
  }, [editingPaymentRow, selectedSupplier?.balances, selectedSupplierId]);
  const amounts = useSupplierPaymentAmounts(
    balancesForCalculation,
    transactionDirection,
  );

  useEffect(() => {
    if (!isOpen) return;
    if (editingPaymentRow) {
      const paymentType =
        editingPaymentRow.currency === 'USD'
          ? 'dollar'
          : editingPaymentRow.currency === 'CARD'
            ? 'karta'
            : 'som';
      setSelectedSupplierId(Number(editingPaymentRow.supplierId ?? 0));
      amounts.applyDraft({
        paymentType,
        amount: editingPaymentRow.amount,
        note: editingPaymentRow.notes ?? '',
      });
      return;
    }
    setSelectedSupplierId(presetSupplierId ?? 0);
    amounts.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    editingPaymentRow?.id,
    editingPaymentRow?.supplierId,
    editingPaymentRow?.currency,
    editingPaymentRow?.amount,
    editingPaymentRow?.notes,
    isOpen,
    presetSupplierId,
  ]);
  const infoItems = useMemo(
    () => [
      { label: t(`${textKeyPrefix}.info.date`), value: currentDate },
      { label: t(`${textKeyPrefix}.info.user`), value: currentUserName },
      { label: t(`${textKeyPrefix}.info.usdRate`), value: formattedUsdRate },
    ],
    [currentDate, currentUserName, formattedUsdRate, t, textKeyPrefix],
  );
  const supplierItems = useMemo<SupplierSearchItem[]>(
    () =>
      suppliers.map((item) => ({
        id: item.id,
        name: item.name,
        phone: item.telephone ?? null,
        address: item.address ?? null,
      })),
    [suppliers],
  );

  const filteredSupplierItems = useMemo(() => {
    const query = supplierSearchQuery.trim().toLowerCase();
    if (!query) return supplierItems;
    return supplierItems.filter((item) =>
      supplierSearchMode === 'phone'
        ? String(item.phone ?? '').toLowerCase().includes(query)
        : item.name.toLowerCase().includes(query),
    );
  }, [supplierItems, supplierSearchMode, supplierSearchQuery]);

  const openSupplierSearch = () => {
    if (lockSupplier) return;
    setSupplierSearchQuery('');
    setSupplierSearchMode('name');
    setSupplierSearchOpen(true);
  };

  const selectSupplier = (id: number) => {
    if (lockSupplier) return;
    setSelectedSupplierId(id);
    amounts.reset();
    setSupplierSearchOpen(false);
  };

  const savePayment = async () => {
    if (!selectedSupplierId) return toast.error(t(`${textKeyPrefix}.form.selectSupplier`));
    if (!Number.isFinite(amounts.parsedAmount) || amounts.parsedAmount <= 0) {
      return toast.error(t('app.suppliers.payment.errorAmount'));
    }

    const mapped = resolveSupplierPaymentType(amounts.paymentType);
    if (mapped.currency === 'USD' && (!usdRate || usdRate <= 0)) {
      return toast.error(t('app.suppliers.payment.errorExchangeRate'));
    }

    const payload = {
      amount: amounts.parsedAmount,
      currency: mapped.currency,
      paymentMethod: mapped.paymentMethod,
      direction: editingPaymentRow?.direction ?? transactionDirection,
      exchangeRate: mapped.currency === 'USD' ? (usdRate ?? undefined) : undefined,
      notes: amounts.note?.trim() || undefined,
      transactionDate: editingPaymentRow?.transactionDate || new Date().toISOString(),
    } as const;

    const created = editingPaymentRow
      ? await updateSupplierPayment(apiBase, editingPaymentRow.id, {
          supplierId: selectedSupplierId,
          ...payload,
        })
      : await createSupplierPayment(apiBase, selectedSupplierId, payload);

    if (!created.success || !created.data) {
      return toast.error(created.message || t('app.suppliers.payment.errorSave'));
    }

    onCreated({
      id: created.data.id,
      documentNumber: created.data.documentNumber ?? null,
      supplierId: selectedSupplierId,
      supplierName: selectedSupplier?.name ?? null,
      direction: editingPaymentRow?.direction ?? transactionDirection,
      amount: Number(created.data.amount ?? amounts.parsedAmount),
      currency: mapped.currency,
      paymentMethod: created.data.paymentMethod ?? mapped.paymentMethod,
      transactionDate: created.data.transactionDate,
      notes: created.data.notes ?? null,
      createdAt: new Date().toISOString(),
    });
    toast.success(editingPaymentRow ? "To'lov tahrirlandi" : t('app.suppliers.payment.success'));
    onClose();
    if (!lockSupplier) setSelectedSupplierId(0);
    amounts.reset();
  };

  return {
    textKeyPrefix,
    infoItems,
    selectedSupplierName: selectedSupplier?.name ?? '',
    selectedSupplierId,
    lockSupplier,
    amounts,
    editingPaymentRow,
    supplierSearchOpen,
    setSupplierSearchOpen,
    supplierSearchQuery,
    setSupplierSearchQuery,
    supplierSearchMode,
    setSupplierSearchMode,
    filteredSupplierItems,
    openSupplierSearch,
    selectSupplier,
    savePayment,
  };
}
