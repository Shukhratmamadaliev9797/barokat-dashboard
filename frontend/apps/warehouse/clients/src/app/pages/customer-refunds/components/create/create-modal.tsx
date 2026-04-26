import { useEffect, useMemo, useRef } from 'react';
import {
  ClientSearchModal,
  ModalLayout,
  useToast,
  type ClientSearchItem,
} from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import type { CustomerRefundRow } from '../../types/customer-refunds.types';
import { CustomerRefundCreateForm } from './create-form';
import {
  useCustomerRefundAmounts,
  useCustomerRefundClient,
  useCustomerRefundCreatePrefill,
  useCustomerRefundCreateSubmit,
  useCustomerRefundInfo,
  useCustomerRefundRate,
} from '../../hooks';

type CustomerRefundCreateModalProps = {
  isOpen: boolean;
  apiBase: string;
  currentUser: unknown;
  initialClient?: {
    id: number;
    name: string;
  } | null;
  editingRefundRow?: CustomerRefundRow | null;
  onClose: () => void;
  onCreated: (row: CustomerRefundRow) => void;
};

export function CustomerRefundCreateModal({
  isOpen,
  apiBase,
  currentUser,
  initialClient = null,
  editingRefundRow,
  onClose,
  onCreated,
}: CustomerRefundCreateModalProps) {
  const { t } = useTranslation();
  const toast = useToast();
  const { currentDate, currentUserName, warehouseName } =
    useCustomerRefundInfo(currentUser);
  const { usdRate, formattedUsdRate } = useCustomerRefundRate(apiBase, isOpen);
  const client = useCustomerRefundClient(apiBase);
  const prefillKeyRef = useRef('');
  const balancesForCalculation = useMemo(() => {
    const base = {
      uzs: Number(client.balances.uzs ?? 0),
      usd: Number(client.balances.usd ?? 0),
      card: Number(client.balances.card ?? 0),
    };

    if (!editingRefundRow) return base;
    if (!client.selectedClientId) return base;
    if (Number(client.selectedClientId) !== Number(editingRefundRow.clientId)) {
      return base;
    }

    const oldAmount = Number(editingRefundRow.amount ?? 0);
    if (!Number.isFinite(oldAmount) || oldAmount <= 0) return base;

    if (editingRefundRow.paymentType === 'DOLLAR') base.usd -= oldAmount;
    else if (editingRefundRow.paymentType === 'KARTA') base.card -= oldAmount;
    else base.uzs -= oldAmount;

    return base;
  }, [client.balances, client.selectedClientId, editingRefundRow]);
  const amounts = useCustomerRefundAmounts(balancesForCalculation);

  useCustomerRefundCreatePrefill({
    isOpen,
    editingRefundRow,
    applyDraft: amounts.applyDraft,
    resetAmounts: amounts.resetAmounts,
    setSelectedClient: client.setSelectedClient,
    resetClient: client.resetClient,
  });

  useEffect(() => {
    if (!isOpen) {
      prefillKeyRef.current = '';
      return;
    }
    if (editingRefundRow) return;
    if (!initialClient?.id) return;

    const key = `initial-${initialClient.id}`;
    if (prefillKeyRef.current === key) return;
    prefillKeyRef.current = key;
    client.setSelectedClient(initialClient.id, initialClient.name);
  }, [
    client.setSelectedClient,
    editingRefundRow,
    initialClient?.id,
    initialClient?.name,
    isOpen,
  ]);

  const handleSave = useCustomerRefundCreateSubmit({
    apiBase,
    currentUserName,
    warehouseName,
    usdRate,
    editingRefundRow,
    selectedClientId: client.selectedClientId,
    clientOptions: client.clientOptions,
    paymentType: amounts.paymentType,
    parsedCustomerAmount: amounts.parsedCustomerAmount,
    note: amounts.note,
    toast,
    t,
    onCreated,
    onClose,
    resetAmounts: amounts.resetAmounts,
    resetClient: client.resetClient,
  });

  const infoItems = useMemo(
    () => [
      { label: t('app.clients.customerRefund.info.date'), value: currentDate },
      { label: t('app.clients.customerRefund.info.user'), value: currentUserName },
      { label: t('app.clients.customerRefund.info.usdRate'), value: formattedUsdRate },
    ],
    [currentDate, currentUserName, formattedUsdRate, t],
  );

  const formLabels = useMemo(
    () => ({
      customerLabel: 'Xaridor',
      customerPlaceholder: 'Xaridor ismi yoki telefon orqali qidiring',
      paymentTypeLabel: 'Qarz turi',
      amountLabel: 'Qarz summasi',
      noteLabel: 'Izoh',
      cancelLabel: 'Bekor qilish',
      saveLabel: 'Saqlash',
    }),
    [],
  );

  return (
    <>
      <ModalLayout
        isOpen={isOpen}
        onClose={onClose}
        title={
          editingRefundRow
            ? "Xaridor qo'shimcha qarzini tahrirlash"
            : "Yangi qo'shimcha qarz"
        }
        width="50vw"
      >
        <CustomerRefundCreateForm
          infoItems={infoItems}
          labels={formLabels}
          customerName={client.customerName}
          paymentType={amounts.paymentType}
          customerAmount={amounts.customerAmount}
          note={amounts.note}
          balanceCards={amounts.balanceCards}
          remainCards={amounts.remainCards}
          onCustomerClick={client.openSearch}
          onPaymentTypeChange={amounts.onPaymentTypeChange}
          onCustomerAmountChange={amounts.onCustomerAmountChange}
          onNoteChange={amounts.onNoteChange}
          onCancel={onClose}
          onSave={() => void handleSave()}
        />
      </ModalLayout>

      <ClientSearchModal
        isOpen={client.searchOpen}
        query={client.searchQuery}
        mode={client.searchMode}
        status={client.searchStatus}
        items={client.searchItems}
        selectedId={client.selectedClientId}
        onQueryChange={client.onSearchQueryChange}
        onModeChange={client.onSearchModeChange}
        onClose={client.closeSearch}
        onSelect={(item: ClientSearchItem) => client.onSelectClient(item)}
      />
    </>
  );
}
