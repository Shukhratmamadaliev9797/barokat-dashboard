import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import {
  deleteSupplierDiscount,
  fetchSupplierDiscounts,
  fetchSupplierOptions,
  type SupplierDiscountListItem,
  type SupplierOption,
} from '../services';
import {
  resolveErrorMessage,
} from '../utils';

export function useSupplierDiscountsPageController() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [rows, setRows] = useState<SupplierDiscountListItem[]>([]);
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<SupplierDiscountListItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const suppliersPath = location.pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers'
    : '/suppliers';
  const discountsPath = location.pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers/discounts'
    : '/suppliers/discounts';
  const supplierAktSverkaBasePath = location.pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers/akt-sverka'
    : '/suppliers/akt-sverka';

  const loadRows = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const [list, supplierList] = await Promise.all([
        fetchSupplierDiscounts(),
        fetchSupplierOptions(),
      ]);
      setRows(list);
      setSuppliers(supplierList);
    } catch (error) {
      setRows([]);
      setSuppliers([]);
      setLoadError(resolveErrorMessage(error, "Chegirmalar ro'yxatini yuklab bo'lmadi"));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRows();
  }, [loadRows]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    const supplierPhoneById = new Map<number, string>(
      suppliers.map((item) => [item.id, String(item.phone ?? '').toLowerCase()]),
    );
    return rows.filter((item) =>
      `${item.supplierName} ${supplierPhoneById.get(item.supplierId) ?? ''}`
        .toLowerCase()
        .includes(q),
    );
  }, [query, rows, suppliers]);

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    try {
      const result = await deleteSupplierDiscount(deleteTarget.id);
      if (!result.success) {
        toast.error(result.message || "Chegirmani o'chirib bo'lmadi");
        return;
      }
      toast.success("Chegirma o'chirildi");
      setDeleteTarget(null);
      await loadRows();
    } finally {
      setDeleting(false);
    }
  }, [deleteTarget, deleting, loadRows, toast]);

  return {
    navigate,
    query,
    setQuery,
    isLoading,
    loadError,
    retryLoad: loadRows,
    filteredRows,
    suppliersPath,
    discountsPath,
    supplierAktSverkaBasePath,
    deleteTarget,
    deleting,
    setDeleteTarget,
    confirmDelete,
  };
}
