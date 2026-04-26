import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from '@frontend-nx2/i18n';
import { useToast } from '@frontend-nx2/ui';
import {
  clientsApiBase,
  deleteCustomerPayment,
  fetchCustomerPayments,
  type CustomerPaymentItem,
} from '../../../services/clients.api';

export function useCustomerPaymentsPage() {
  const { t } = useTranslation();
  const toast = useToast();
  const apiBase = clientsApiBase();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [clientNameFilter, setClientNameFilter] = useState('');
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [items, setItems] = useState<CustomerPaymentItem[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<CustomerPaymentItem | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);

  const loadPayments = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const rows = await fetchCustomerPayments(
        apiBase,
        { page: 1, limit: 100 },
        { strict: true },
      );
      setItems(rows);
    } catch (error) {
      setItems([]);
      setLoadError(
        error instanceof Error && error.message.trim()
          ? error.message
          : "Xaridor to'lovlarini yuklab bo'lmadi",
      );
    } finally {
      setIsLoading(false);
    }
  }, [apiBase]);

  useEffect(() => {
    void loadPayments();
  }, [loadPayments]);

  const labels = useMemo(
    () => ({
      paymentType: {
        SOM: t('app.clients.customerPayment.table.paymentType.som'),
        DOLLAR: t('app.clients.customerPayment.table.paymentType.dollar'),
        KARTA: t('app.clients.customerPayment.table.paymentType.card'),
      },
      status: {
        confirmed: t('app.clients.customerPayment.table.status.confirmed'),
        cancelled: t('app.clients.customerPayment.table.status.cancelled'),
      },
    }),
    [t],
  );

  const filteredItems = useMemo(() => {
    const clientKeyword = clientNameFilter.trim().toLowerCase();
    const phoneKeyword = clientNameFilter.replace(/\D+/g, '');
    return items.filter((row) => {
      if (clientKeyword) {
        const byName = String(row.clientName ?? '')
          .toLowerCase()
          .includes(clientKeyword);
        const byPhone = phoneKeyword
          ? String(row.clientPhone ?? '')
              .replace(/\D+/g, '')
              .includes(phoneKeyword)
          : false;
        if (!byName && !byPhone) return false;
      }
      if (paymentTypeFilter && row.paymentType !== paymentTypeFilter) return false;
      const rowDate = row.paymentDate ? String(row.paymentDate).slice(0, 10) : '';
      if (fromDate && rowDate && rowDate < fromDate) return false;
      if (toDate && rowDate && rowDate > toDate) return false;
      if ((fromDate || toDate) && !rowDate) return false;
      return true;
    });
  }, [items, clientNameFilter, paymentTypeFilter, fromDate, toDate]);

  const resetFilters = () => {
    setClientNameFilter('');
    setPaymentTypeFilter('');
    setFromDate('');
    setToDate('');
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    const result = await deleteCustomerPayment(apiBase, deleteTarget.id);
    setIsDeleting(false);
    if (!result.success) {
      toast.error(result.message || "To'lovni o'chirib bo'lmadi");
      return;
    }
    const deletedId = deleteTarget.id;
    setItems((prev) => prev.filter((item) => item.id !== deletedId));
    setDeleteTarget(null);
    toast.success("To'lov o'chirildi");
  };

  return {
    apiBase,
    isCreateOpen,
    isLoading,
    loadError,
    clientNameFilter,
    paymentTypeFilter,
    fromDate,
    toDate,
    items,
    deleteTarget,
    filteredItems,
    isDeleting,
    labels,
    t,
    resetFilters,
    loadPayments,
    setIsCreateOpen,
    setClientNameFilter,
    setPaymentTypeFilter,
    setFromDate,
    setToDate,
    setItems,
    setDeleteTarget,
    confirmDelete,
  };
}
