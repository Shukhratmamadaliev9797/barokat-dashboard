import { useEffect, useMemo, useRef } from 'react';
import {
  ClientSearchModal,
  ModalLayout,
  useToast,
  type ClientSearchItem,
} from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import { useCustomerRefundInfo } from '../../customer-refunds/hooks/use-customer-refund-info';
import { useCustomerRefundRate } from '../../customer-refunds/hooks/use-customer-refund-rate';
import { useCustomerRefundClient } from '../../customer-refunds/hooks/use-customer-refund-client';
import { useCustomerPaymentAmounts } from '../hooks/use-customer-payment-amounts';
import { createCustomerPayment, updateCustomerPayment } from '../../../services/clients.api';
import type { CustomerPaymentItem } from '../../../services/clients.api';
import { CustomerPaymentCreateForm } from './create-form';

type CustomerPaymentCreateModalProps = {
  isOpen: boolean;
  apiBase: string;
  currentUser: unknown;
  initialClient?: {
    id: number;
    name: string;
  } | null;
  editingPaymentRow?: CustomerPaymentItem | null;
  onClose: () => void;
  onCreated: (item: CustomerPaymentItem) => void;
};

export function CustomerPaymentCreateModal({
  isOpen,
  apiBase,
  currentUser,
  initialClient = null,
  editingPaymentRow = null,
  onClose,
  onCreated,
}: CustomerPaymentCreateModalProps) {
  const { t } = useTranslation();
  const toast = useToast();
  const { currentDate, currentUserName, warehouseName } =
    useCustomerRefundInfo(currentUser);
  const { usdRate, formattedUsdRate } = useCustomerRefundRate(apiBase, isOpen);
  const client = useCustomerRefundClient(apiBase);
  const balancesForCalculation = useMemo(() => {
    const base = {
      uzs: Number(client.balances.uzs ?? 0),
      usd: Number(client.balances.usd ?? 0),
      card: Number(client.balances.card ?? 0),
    };

    if (!editingPaymentRow) return base;
    if (!client.selectedClientId) return base;
    if (Number(client.selectedClientId) !== Number(editingPaymentRow.clientId)) {
      return base;
    }

    const oldAmount = Number(editingPaymentRow.customerAmount ?? 0);
    if (!Number.isFinite(oldAmount) || oldAmount <= 0) return base;

    if (editingPaymentRow.paymentType === 'DOLLAR') base.usd -= oldAmount;
    else if (editingPaymentRow.paymentType === 'KARTA') base.card -= oldAmount;
    else base.uzs -= oldAmount;

    return base;
  }, [client.balances, client.selectedClientId, editingPaymentRow]);
  const amounts = useCustomerPaymentAmounts(balancesForCalculation);
  const prefillKeyRef = useRef('');

  useEffect(() => {
    if (!isOpen) {
      prefillKeyRef.current = '';
      amounts.resetAmounts();
      client.resetClient();
      return;
    }
    if (editingPaymentRow) {
      const key = `edit-${editingPaymentRow.id}`;
      if (prefillKeyRef.current === key) return;
      const typeMap: Record<string, 'som' | 'dollar' | 'karta'> = {
        SOM: 'som',
        DOLLAR: 'dollar',
        KARTA: 'karta',
      };
      client.setSelectedClient(
        editingPaymentRow.clientId,
        editingPaymentRow.clientName || `#${editingPaymentRow.clientId}`,
      );
      amounts.applyDraft({
        paymentType: typeMap[editingPaymentRow.paymentType] ?? 'som',
        customerAmount: String(editingPaymentRow.customerAmount ?? ''),
        note: editingPaymentRow.notes ?? '',
      });
      prefillKeyRef.current = key;
      return;
    }
    if (initialClient?.id) {
      const key = `initial-${initialClient.id}`;
      if (prefillKeyRef.current === key) return;
      client.setSelectedClient(initialClient.id, initialClient.name);
      prefillKeyRef.current = key;
      return;
    }
    if (prefillKeyRef.current !== 'create-empty') {
      amounts.resetAmounts();
      client.resetClient();
      prefillKeyRef.current = 'create-empty';
    }
  }, [
    isOpen,
    editingPaymentRow,
    editingPaymentRow?.id,
    editingPaymentRow?.clientId,
    editingPaymentRow?.clientName,
    editingPaymentRow?.paymentType,
    editingPaymentRow?.customerAmount,
    editingPaymentRow?.notes,
    initialClient?.id,
    initialClient?.name,
  ]);

  const infoItems = useMemo(
    () => [
      { label: t('app.clients.customerPayment.info.date'), value: currentDate },
      {
        label: t('app.clients.customerPayment.info.user'),
        value: currentUserName,
      },
      {
        label: t('app.clients.customerPayment.info.usdRate'),
        value: formattedUsdRate,
      },
    ],
    [currentDate, currentUserName, formattedUsdRate, t],
  );

  const formLabels = useMemo(
    () => ({
      customerLabel: t('app.clients.customerPayment.form.customerLabel'),
      customerPlaceholder: t(
        'app.clients.customerPayment.form.customerPlaceholder',
      ),
      paymentTypeLabel: t('app.clients.customerPayment.form.paymentType'),
      amountLabel: t('app.clients.customerPayment.form.amount'),
      noteLabel: t('app.clients.customerPayment.form.note'),
      cancelLabel: t('app.clients.customerPayment.form.cancel'),
      saveLabel: 'Saqlash',
    }),
    [t],
  );

  const handleSave = async () => {
    if (!client.selectedClientId) {
      toast.error(t('app.clients.customerPayment.messages.selectCustomer'));
      return;
    }

    const parsedAmount = amounts.parsedCustomerAmount;
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      toast.error(t('app.clients.customerPayment.messages.amountInvalid'));
      return;
    }

    const paymentTypeMap: Record<string, 'SOM' | 'DOLLAR' | 'KARTA'> = {
      som: 'SOM',
      dollar: 'DOLLAR',
      karta: 'KARTA',
    };
    const mappedPaymentType = paymentTypeMap[amounts.paymentType] ?? 'SOM';
    if (mappedPaymentType === 'DOLLAR' && (!usdRate || usdRate <= 0)) {
      toast.error(t('app.clients.customerPayment.messages.rateMissing'));
      return;
    }

    const payload = {
      clientId: client.selectedClientId,
      paymentType: mappedPaymentType,
      customerAmount: parsedAmount,
      cashAmount: parsedAmount,
      warehouseName: warehouseName,
      paymentDate: editingPaymentRow?.paymentDate || new Date().toISOString(),
      exchangeRate:
        Number.isFinite(usdRate ?? NaN) && Number(usdRate) > 0
          ? Number(usdRate)
          : 1,
      notes: amounts.note?.trim() || undefined,
      createdByUser: currentUserName,
    };

    const created = editingPaymentRow
      ? await updateCustomerPayment(apiBase, editingPaymentRow.id, payload)
      : await createCustomerPayment(apiBase, payload);

    if (!created) {
      toast.error(
        editingPaymentRow
          ? "Xaridor to'lovini tahrirlab bo'lmadi"
          : t('app.clients.customerPayment.messages.saveError'),
      );
      return;
    }

    onCreated(created);
    toast.success(
      editingPaymentRow
        ? "Xaridor to'lovi muvaffaqiyatli tahrirlandi"
        : t('app.clients.customerPayment.messages.saveSuccess'),
    );
    onClose();
    amounts.resetAmounts();
    client.resetClient();
  };

  return (
    <>
      <ModalLayout
        isOpen={isOpen}
        onClose={onClose}
        title={
          editingPaymentRow
            ? "Xaridor to'lovini tahrirlash"
            : t('app.clients.customerPayment.modalTitle')
        }
        width="50vw"
      >
        <CustomerPaymentCreateForm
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
