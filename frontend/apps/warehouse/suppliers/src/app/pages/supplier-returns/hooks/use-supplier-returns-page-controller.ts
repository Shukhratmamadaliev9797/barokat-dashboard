import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import {
  deleteSupplierReturn,
  fetchSupplierOptions,
  fetchSupplierReturnById,
  fetchSupplierReturns,
  type SupplierOption,
  type SupplierReturnListItem,
} from '../services/supplier-returns.api';
import type { SupplierReturnsPageController } from '../types';
import {
  filterSupplierReturnRows,
  mapSupplierReturnRows,
  resolveSupplierReturnsPaths,
} from '../utils';

export function useSupplierReturnsPageController(): SupplierReturnsPageController {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const [supplierSearch, setSupplierSearch] = useState('');
  const [paymentType, setPaymentType] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [items, setItems] = useState<SupplierReturnListItem[]>([]);
  const [quantityById, setQuantityById] = useState<Record<number, number>>({});
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { suppliersPath, returnsPath } = resolveSupplierReturnsPaths(location.pathname);

  const loadData = async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const [returnsList, supplierList] = await Promise.all([
        fetchSupplierReturns({ limit: 100 }),
        fetchSupplierOptions(),
      ]);
      setItems(returnsList);
      setSuppliers(supplierList);
    } catch {
      setItems([]);
      setSuppliers([]);
      setLoadError("Qaytarishlar ro'yxatini yuklab bo'lmadi");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  useEffect(() => {
    if (items.length === 0) {
      setQuantityById({});
      return;
    }
    let isActive = true;
    void (async () => {
      const nextMap: Record<number, number> = {};
      await Promise.all(
        items.map(async (item) => {
          const detail = await fetchSupplierReturnById(item.id).catch(() => null);
          const quantity = (detail?.lines ?? []).reduce(
            (sum, line) => sum + Number(line.quantity ?? 0),
            0,
          );
          nextMap[item.id] = Number.isFinite(quantity) ? quantity : 0;
        }),
      );
      if (isActive) setQuantityById(nextMap);
    })();
    return () => {
      isActive = false;
    };
  }, [items]);

  const rows = useMemo(
    () =>
      filterSupplierReturnRows(
        mapSupplierReturnRows(items, suppliers, quantityById),
        supplierSearch,
        paymentType,
        dateFrom,
        dateTo,
      ),
    [items, quantityById, supplierSearch, paymentType, dateFrom, dateTo, suppliers],
  );

  const deleteReturn = async () => {
    if (deleteTargetId == null) return;
    setIsDeleting(true);
    const result = await deleteSupplierReturn(deleteTargetId);
    setIsDeleting(false);
    if (!result.success) {
      toast.error(result.message || "Tovar qaytarishni o'chirishda xatolik yuz berdi");
      return;
    }
    toast.success("Tovar qaytarish o'chirildi");
    setDeleteTargetId(null);
    await loadData();
  };

  const resetFilters = () => {
    setSupplierSearch('');
    setPaymentType('');
    setDateFrom('');
    setDateTo('');
  };

  const requestDelete = (id: number) => {
    setDeleteTargetId(id);
  };

  return {
    isLoading,
    loadError,
    supplierSearch,
    setSupplierSearch,
    paymentType,
    setPaymentType,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    rows,
    returnsPath,
    suppliersPath,
    navigate,
    resetFilters,
    requestDelete,
    deleteTargetId,
    setDeleteTargetId,
    isDeleting,
    deleteReturn,
    items,
    suppliers,
    quantityById,
    retryLoad: loadData,
  };
}
