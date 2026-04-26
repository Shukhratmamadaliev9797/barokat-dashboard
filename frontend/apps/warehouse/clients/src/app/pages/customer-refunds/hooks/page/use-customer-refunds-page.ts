import { useEffect, useMemo, useState } from 'react';
import type { NavigateFunction } from 'react-router-dom';
import {
  clientsApiBase,
  deleteCustomerRefund,
  fetchCustomerRefunds,
  type ClientItem,
} from '../../../../services/clients.api';
import {
  mapCustomerRefundItemToRow,
  type CustomerRefundRow,
} from '../../types/customer-refunds.types';

type LocationState = { openRefundId?: unknown };

type ToastLike = {
  error: (message: string) => void;
  success: (message: string) => void;
};

type Params = {
  locationState: unknown;
  navigate: NavigateFunction;
  toast: ToastLike;
};

export function useCustomerRefundsPage({
  locationState,
  navigate,
  toast,
}: Params) {
  const apiBase = clientsApiBase();
  const [clientNameFilter, setClientNameFilter] = useState('');
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [rows, setRows] = useState<CustomerRefundRow[]>([]);
  const [rowsLoading, setRowsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedRefundRow, setSelectedRefundRow] = useState<CustomerRefundRow | null>(
    null,
  );
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingRefundRow, setEditingRefundRow] = useState<CustomerRefundRow | null>(
    null,
  );
  const [deleteTarget, setDeleteTarget] = useState<CustomerRefundRow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const reload = async () => {
    setRowsLoading(true);
    setLoadError(null);
    try {
      const payload = await fetchCustomerRefunds(
        apiBase,
        { page: 1, limit: 100 },
        { strict: true },
      );
      const mapped = payload.map((item) =>
        mapCustomerRefundItemToRow(item, [] as ClientItem[]),
      );
      setRows(mapped);
    } catch (error) {
      setRows([]);
      setLoadError(
        error instanceof Error && error.message.trim()
          ? error.message
          : "Xaridor qo'shimcha qarzlarini yuklab bo'lmadi",
      );
    } finally {
      setRowsLoading(false);
    }
  };

  useEffect(() => {
    void reload();
  }, [apiBase]);

  const filteredRows = useMemo(() => {
    const clientKeyword = clientNameFilter.trim().toLowerCase();
    const phoneKeyword = clientNameFilter.replace(/\D+/g, '');
    return rows.filter((row) => {
      if (clientKeyword) {
        const byName = String(row.clientName ?? '')
          .toLowerCase()
          .includes(clientKeyword);
        const byPhone = phoneKeyword
          ? String(row.phone ?? '')
              .replace(/\D+/g, '')
              .includes(phoneKeyword)
          : false;
        if (!byName && !byPhone) return false;
      }
      if (paymentTypeFilter && row.paymentType !== paymentTypeFilter) return false;
      const rowDate = row.refundDate ? String(row.refundDate).slice(0, 10) : '';
      if (fromDate && rowDate && rowDate < fromDate) return false;
      if (toDate && rowDate && rowDate > toDate) return false;
      if ((fromDate || toDate) && !rowDate) return false;
      return true;
    });
  }, [rows, clientNameFilter, paymentTypeFilter, fromDate, toDate]);

  useEffect(() => {
    const state = (locationState ?? {}) as LocationState;
    const targetId = Number(state.openRefundId ?? 0);
    if (!Number.isInteger(targetId) || targetId <= 0) return;
    const targetRow = rows.find((row) => row.id === targetId);
    if (!targetRow) return;
    setSelectedRefundRow(targetRow);
    navigate('/clients/customer-refunds', { replace: true, state: {} });
  }, [locationState, navigate, rows]);

  const resetFilters = () => {
    setClientNameFilter('');
    setPaymentTypeFilter('');
    setFromDate('');
    setToDate('');
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    void deleteCustomerRefund(apiBase, deleteTarget.id).then((result) => {
      setIsDeleting(false);
      if (!result.success) {
        toast.error(result.message || "Qayta to'lovni o'chirib bo'lmadi");
        return;
      }
      const deletedId = deleteTarget.id;
      setRows((prev) => prev.filter((item) => item.id !== deletedId));
      setDeleteTarget(null);
      setSelectedRefundRow((prev) => (prev?.id === deletedId ? null : prev));
      setEditingRefundRow((prev) => (prev?.id === deletedId ? null : prev));
      toast.success("Qayta to'lov o'chirildi");
    });
  };

  return {
    apiBase,
    clientNameFilter,
    deleteTarget,
    editingRefundRow,
    filteredRows,
    fromDate,
    isCreateOpen,
    isDeleting,
    paymentTypeFilter,
    rowsLoading,
    loadError,
    selectedRefundRow,
    toDate,
    confirmDelete,
    reload,
    resetFilters,
    setClientNameFilter,
    setDeleteTarget,
    setEditingRefundRow,
    setFromDate,
    setIsCreateOpen,
    setPaymentTypeFilter,
    setRows,
    setSelectedRefundRow,
    setToDate,
  };
}
