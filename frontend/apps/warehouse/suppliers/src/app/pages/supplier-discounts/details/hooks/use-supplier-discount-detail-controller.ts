import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import {
  deleteSupplierDiscount,
  fetchIncomingLines,
  fetchSupplierDiscountById,
  fetchSupplierOptions,
  type SupplierOption,
} from '../../services/supplier-discounts.api';
import type { DiscountLineView, SupplierDiscountDetail } from '../types';
import { resolveErrorMessage } from '../utils';

export function useSupplierDiscountDetailController() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const toast = useToast();
  const documentId = Number(id ?? 0);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [detail, setDetail] = useState<SupplierDiscountDetail | null>(null);
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [fallbackLines, setFallbackLines] = useState<DiscountLineView[]>([]);
  const [fallbackLinesLoading, setFallbackLinesLoading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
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
  const incomingPath = `${suppliersPath}/incoming`;

  const load = useCallback(async (isActive?: () => boolean) => {
    if (!documentId) {
      if (!isActive || isActive()) {
        setLoading(false);
        setLoadError("Chegirma hujjati ID noto'g'ri");
      }
      return;
    }

    if (!isActive || isActive()) {
      setLoading(true);
      setLoadError(null);
    }
    try {
      const [detailPayload, supplierList] = await Promise.all([
        fetchSupplierDiscountById(documentId),
        fetchSupplierOptions(),
      ]);
      if (isActive && !isActive()) return;
      setDetail(detailPayload);
      setSuppliers(supplierList);
      if (!detailPayload) {
        setLoadError('Chegirma hujjati topilmadi');
      }
    } catch (error) {
      if (isActive && !isActive()) return;
      setDetail(null);
      setSuppliers([]);
      setLoadError(resolveErrorMessage(error, "Chegirma hujjatini yuklab bo'lmadi"));
    } finally {
      if (!isActive || isActive()) setLoading(false);
    }
  }, [documentId]);

  useEffect(() => {
    let isMounted = true;
    const isActive = () => isMounted;
    void load(isActive);
    return () => {
      isMounted = false;
    };
  }, [load]);

  const supplierName = useMemo(() => {
    if (!detail) return '-';
    return (
      detail.supplierName ||
      suppliers.find((item) => item.id === detail.supplierId)?.name ||
      `#${detail.supplierId}`
    );
  }, [detail, suppliers]);

  const lines = useMemo<DiscountLineView[]>(() => {
    if (!detail) return [];
    const detailLines = detail.lines.map((line, index) => {
      const quantity = Number(line.quantity ?? 0);
      const oldPrice = Number(line.oldPrice ?? 0);
      const newPrice = Number(line.newPrice ?? 0);
      const safeQuantity = Number.isFinite(quantity) ? quantity : 0;
      const safeOldPrice = Number.isFinite(oldPrice) ? oldPrice : 0;
      const safeNewPrice = Number.isFinite(newPrice) ? newPrice : 0;
      return {
        id: Number.isInteger(line.id) && line.id > 0 ? line.id : index + 1,
        title: line.productName || "Noma'lum mahsulot",
        unit: line.unit || 'dona',
        quantity: safeQuantity,
        oldPrice: safeOldPrice,
        newPrice: safeNewPrice,
        oldTotalAmount: safeQuantity * safeOldPrice,
        newTotalAmount: safeQuantity * safeNewPrice,
      };
    });
    return detailLines.length > 0 ? detailLines : fallbackLines;
  }, [detail, fallbackLines]);

  useEffect(() => {
    if (!detail) return;
    if ((detail.lines ?? []).length > 0 || !detail.purchaseReceiptId) {
      setFallbackLines([]);
      setFallbackLinesLoading(false);
      return;
    }

    const percent = Number(detail.discountPercent ?? 0);
    const safePercent = Number.isFinite(percent) && percent > 0 ? percent : 0;
    setFallbackLinesLoading(true);
    void fetchIncomingLines(detail.purchaseReceiptId)
      .then((items) => {
        const mapped: DiscountLineView[] = items.map((line, index) => {
          const oldPrice = Number(line.oldPrice ?? 0);
          const quantity = Number(line.quantity ?? 0);
          const newPrice =
            safePercent > 0
              ? Number((oldPrice - (oldPrice * safePercent) / 100).toFixed(2))
              : oldPrice;
          const safeQuantity = Number.isFinite(quantity) ? quantity : 0;
          const safeOldPrice = Number.isFinite(oldPrice) ? oldPrice : 0;
          const safeNewPrice = Number.isFinite(newPrice) ? newPrice : 0;
          return {
            id: Number(line.id) > 0 ? Number(line.id) : index + 1,
            title: line.title || "Noma'lum mahsulot",
            unit: line.unit || 'dona',
            quantity: safeQuantity,
            oldPrice: safeOldPrice,
            newPrice: safeNewPrice,
            oldTotalAmount: safeQuantity * safeOldPrice,
            newTotalAmount: safeQuantity * safeNewPrice,
          };
        });
        setFallbackLines(mapped);
      })
      .catch((error) => {
        setFallbackLines([]);
        toast.error(resolveErrorMessage(error, "Kirim mahsulotlarini yuklab bo'lmadi"));
      })
      .finally(() => setFallbackLinesLoading(false));
  }, [detail, toast]);

  const confirmDelete = useCallback(async () => {
    if (!detail || deleting) return;
    setDeleting(true);
    try {
      const result = await deleteSupplierDiscount(detail.id);
      if (!result.success) {
        toast.error(result.message || "Chegirmani o'chirib bo'lmadi");
        return;
      }
      toast.success("Chegirma o'chirildi");
      navigate(discountsPath);
    } finally {
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  }, [deleting, detail, discountsPath, navigate, toast]);

  return {
    navigate,
    loading,
    loadError,
    detail,
    lines,
    supplierName,
    fallbackLinesLoading,
    suppliersPath,
    discountsPath,
    supplierAktSverkaBasePath,
    incomingPath,
    showDeleteConfirm,
    deleting,
    setShowDeleteConfirm,
    confirmDelete,
    retryLoad: () => load(),
  };
}
