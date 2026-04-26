import {
  createCustomerRefund,
  updateCustomerRefund,
  type ClientItem,
} from '../../../../services/clients.api';
import {
  mapCustomerRefundItemToRow,
  type CustomerRefundRow,
} from '../../types/customer-refunds.types';

type ToastLike = {
  error: (message: string) => void;
  success: (message: string) => void;
};

type TFunc = (key: string) => string;

type Params = {
  apiBase: string;
  currentUserName: string;
  warehouseName: string;
  usdRate: number | null;
  editingRefundRow?: CustomerRefundRow | null;
  selectedClientId: number | null;
  clientOptions: ClientItem[];
  paymentType: 'som' | 'dollar' | 'karta';
  parsedCustomerAmount: number;
  note: string;
  toast: ToastLike;
  t: TFunc;
  onCreated: (row: CustomerRefundRow) => void;
  onClose: () => void;
  resetAmounts: () => void;
  resetClient: () => void;
};

export function useCustomerRefundCreateSubmit(params: Params) {
  const {
    apiBase,
    currentUserName,
    warehouseName,
    usdRate,
    editingRefundRow,
    selectedClientId,
    clientOptions,
    paymentType,
    parsedCustomerAmount,
    note,
    toast,
    t,
    onCreated,
    onClose,
    resetAmounts,
    resetClient,
  } = params;

  return async () => {
    if (!selectedClientId) {
      toast.error(t('app.clients.customerRefund.messages.selectCustomer'));
      return;
    }
    if (!Number.isFinite(parsedCustomerAmount) || parsedCustomerAmount <= 0) {
      toast.error(t('app.clients.customerRefund.messages.amountInvalid'));
      return;
    }

    const paymentTypeMap: Record<string, 'SOM' | 'DOLLAR' | 'KARTA'> = {
      som: 'SOM',
      dollar: 'DOLLAR',
      karta: 'KARTA',
    };
    const mappedPaymentType = paymentTypeMap[paymentType] ?? 'SOM';
    if (mappedPaymentType === 'DOLLAR' && (!usdRate || usdRate <= 0)) {
      toast.error(t('app.clients.customerRefund.messages.rateMissing'));
      return;
    }

    const payload = {
      clientId: selectedClientId,
      paymentType: mappedPaymentType,
      customerAmount: parsedCustomerAmount,
      cashAmount: parsedCustomerAmount,
      warehouseName,
      refundDate: editingRefundRow?.refundDate || new Date().toISOString(),
      exchangeRate:
        mappedPaymentType === 'DOLLAR' ? (usdRate ?? undefined) : undefined,
      notes: note?.trim() || undefined,
      createdByUser: currentUserName,
    };

    const created = editingRefundRow
      ? await updateCustomerRefund(apiBase, editingRefundRow.id, payload)
      : await createCustomerRefund(apiBase, payload);

    if (!created) {
      toast.error(t('app.clients.customerRefund.messages.saveError'));
      return;
    }

    const selectedClient = clientOptions.find((item) => item.id === selectedClientId);
    onCreated(mapCustomerRefundItemToRow(created, clientOptions, selectedClient));
    toast.success(
      editingRefundRow
        ? "Qayta to'lov tahrirlandi"
        : t('app.clients.customerRefund.messages.saveSuccess'),
    );
    onClose();
    resetAmounts();
    resetClient();
  };
}
