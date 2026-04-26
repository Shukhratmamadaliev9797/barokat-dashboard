import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import {
  deleteSupplierPayment,
  fetchSupplierPayments,
  fetchSuppliersList,
  supplierApiBase,
  type SupplierItem,
  type SupplierPaymentListItem,
} from '../../suppliers/services/suppliers.api';
import {
  type SupplierPaymentsDirection,
  type SupplierPaymentsTextKeyPrefix,
} from '../types';
import {
  filterSupplierPaymentRows,
  resolveSupplierPaymentsPaths,
} from '../utils';

type Params = {
  autoOpenCreate: boolean;
  textKeyPrefix: SupplierPaymentsTextKeyPrefix;
  transactionDirection: SupplierPaymentsDirection;
};

export function useSupplierPaymentsPageController({
  autoOpenCreate,
  textKeyPrefix,
  transactionDirection,
}: Params) {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const apiBase = supplierApiBase();
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(autoOpenCreate);
  const [suppliers, setSuppliers] = useState<SupplierItem[]>([]);
  const [rows, setRows] = useState<SupplierPaymentListItem[]>([]);
  const [supplierNameFilter, setSupplierNameFilter] = useState('');
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [detailsRow, setDetailsRow] = useState<SupplierPaymentListItem | null>(
    null,
  );
  const [editingPaymentRow, setEditingPaymentRow] =
    useState<SupplierPaymentListItem | null>(null);
  const [deleteTargetRow, setDeleteTargetRow] =
    useState<SupplierPaymentListItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { suppliersPath, currentPaymentsPath, supplierAktSverkaBasePath } =
    resolveSupplierPaymentsPaths(location.pathname, transactionDirection);
  const suppliersById = useMemo(
    () => new Map(suppliers.map((item) => [item.id, item])),
    [suppliers],
  );
  const load = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const [supplierRows, paymentRows] = await Promise.all([
        fetchSuppliersList(apiBase),
        fetchSupplierPayments(apiBase, {
          page: 1,
          limit: 200,
          direction: transactionDirection,
        }),
      ]);
      const mapById = new Map(supplierRows.map((item) => [item.id, item.name]));
      setSuppliers(supplierRows);
      setRows(
        paymentRows.map((item) => ({
          ...item,
          supplierName: mapById.get(item.supplierId) ?? item.supplierName ?? null,
        })),
      );
    } catch {
      setSuppliers([]);
      setRows([]);
      setLoadError("To'lovlar ma'lumotini yuklab bo'lmadi");
    } finally {
      setIsLoading(false);
    }
  }, [apiBase, transactionDirection]);
  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    setIsCreateOpen(autoOpenCreate);
  }, [autoOpenCreate]);

  useEffect(() => {
    const state = (location.state ?? {}) as { openPaymentId?: unknown };
    const targetId = Number(state.openPaymentId ?? 0);
    if (!Number.isInteger(targetId) || targetId <= 0) return;
    const targetRow = rows.find((row) => row.id === targetId);
    if (!targetRow) return;
    setDetailsRow(targetRow);
    navigate(currentPaymentsPath, { replace: true, state: {} });
  }, [currentPaymentsPath, location.state, navigate, rows]);

  const filteredRows = useMemo(
    () =>
      filterSupplierPaymentRows(rows, {
        supplierName: supplierNameFilter,
        paymentType: paymentTypeFilter,
        fromDate,
        toDate,
      }),
    [fromDate, paymentTypeFilter, rows, supplierNameFilter, toDate],
  );

  const resetFilters = () => {
    setSupplierNameFilter('');
    setPaymentTypeFilter('');
    setFromDate('');
    setToDate('');
    toast.info('Filtrlar tozalandi');
  };

  const requestDelete = (row: SupplierPaymentListItem) => {
    setDeleteTargetRow(row);
    toast.warning("O'chirishni tasdiqlang");
  };

  const deletePayment = async () => {
    if (!deleteTargetRow) return;
    setIsDeleting(true);
    const result = await deleteSupplierPayment(apiBase, deleteTargetRow.id);
    setIsDeleting(false);

    if (!result.success) {
      toast.error(result.message || "To'lovni o'chirishda xatolik yuz berdi");
      return;
    }
    toast.success("To'lov o'chirildi");
    const deletedId = deleteTargetRow.id;
    setDeleteTargetRow(null);
    setDetailsRow((prev) => (prev?.id === deletedId ? null : prev));
    setEditingPaymentRow((prev) => (prev?.id === deletedId ? null : prev));
    await load();
  };

  return {
    textKeyPrefix,
    transactionDirection,
    currentUser,
    apiBase,
    suppliers,
    suppliersById,
    filteredRows,
    isLoading,
    loadError,
    retryLoad: load,
    isCreateOpen,
    setIsCreateOpen,
    editingPaymentRow,
    setEditingPaymentRow,
    detailsRow,
    setDetailsRow,
    deleteTargetRow,
    setDeleteTargetRow,
    isDeleting,
    deletePayment,
    requestDelete,
    supplierNameFilter,
    setSupplierNameFilter,
    paymentTypeFilter,
    setPaymentTypeFilter,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    resetFilters,
    navigate,
    suppliersPath,
    currentPaymentsPath,
    supplierAktSverkaBasePath,
    onCreated: () => {
      void load();
    },
  };
}
