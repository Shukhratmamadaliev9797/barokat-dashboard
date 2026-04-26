import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useToast, type InfoListTableColumn } from '@frontend-nx2/ui';
import {
  deleteSupplierReturn,
  fetchSupplierOptions,
  fetchSupplierReturnById,
  type SupplierReturnDetail,
  type SupplierOption,
} from '../../services/supplier-returns.api';
import type { SupplierReturnDetailController } from '../types';
import {
  formatSupplierReturnDetailMoney,
  formatSupplierReturnLineQuantity,
} from '../utils';

export function useSupplierReturnDetailController(): SupplierReturnDetailController {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { id } = useParams();
  const documentId = Number(id ?? 0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [detail, setDetail] = useState<SupplierReturnDetail | null>(null);
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const suppliersPath = location.pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers'
    : '/suppliers';
  const returnsPath = location.pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers/returns'
    : '/suppliers/returns';

  const load = useCallback(async () => {
      if (!documentId) {
        setLoading(false);
        setLoadError("Tovar qaytarish hujjati topilmadi");
        return;
      }
      setLoading(true);
      setLoadError(null);
      try {
        const [detailPayload, supplierList] = await Promise.all([
          fetchSupplierReturnById(documentId),
          fetchSupplierOptions(),
        ]);
        setDetail(detailPayload);
        setSuppliers(supplierList);
        if (!detailPayload) {
          setLoadError("Tovar qaytarish hujjati topilmadi");
        }
      } catch {
        setDetail(null);
        setSuppliers([]);
        setLoadError("Tovar qaytarish ma'lumotini yuklab bo'lmadi");
      } finally {
        setLoading(false);
      }
  }, [documentId]);

  useEffect(() => {
    void load();
  }, [load]);

  const supplierName = useMemo(
    () =>
      suppliers.find((item) => item.id === detail?.supplierId)?.name ??
      `#${detail?.supplierId ?? ''}`,
    [detail?.supplierId, suppliers],
  );

  const lineColumns: InfoListTableColumn<SupplierReturnDetail['lines'][number]>[] =
    [
      { key: 'productName', header: 'Mahsulot', renderCell: (row) => row.productName },
      {
        key: 'quantity',
        header: 'Miqdor',
        align: 'right',
        renderCell: (row) => formatSupplierReturnLineQuantity(row.quantity, row.unit),
      },
      {
        key: 'price',
        header: 'Narx',
        align: 'right',
        renderCell: (row) => formatSupplierReturnDetailMoney(Number(row.price ?? 0)),
      },
      {
        key: 'lineTotal',
        header: 'Summa',
        align: 'right',
        renderCell: (row) => formatSupplierReturnDetailMoney(Number(row.lineTotal ?? 0)),
      },
    ];

  const requestDelete = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (!detail || deleting) return;
    setDeleting(true);
    const result = await deleteSupplierReturn(detail.id);
    setDeleting(false);
    if (!result.success) {
      toast.error(result.message || "Tovar qaytarishni o'chirishda xatolik yuz berdi");
      return;
    }
    toast.success("Tovar qaytarish o'chirildi");
    setShowDeleteConfirm(false);
    navigate(returnsPath);
  };

  return {
    loading,
    loadError,
    detail,
    suppliers,
    supplierName,
    lineColumns,
    suppliersPath,
    returnsPath,
    navigate,
    showDeleteConfirm,
    setShowDeleteConfirm,
    deleting,
    requestDelete,
    confirmDelete,
    retryLoad: load,
  };
}
