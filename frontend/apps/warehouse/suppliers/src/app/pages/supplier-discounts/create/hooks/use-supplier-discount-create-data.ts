import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { type SupplierSearchMode, useToast } from '@frontend-nx2/ui';
import {
  fetchIncomingLines,
  fetchIncomingOptions,
  fetchSupplierDiscountById,
  fetchSupplierOptions,
  type IncomingLine,
  type IncomingOption,
  type SupplierOption,
} from '../../services/supplier-discounts.api';
import { resolveErrorMessage } from '../utils';

export function useSupplierDiscountCreateData() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const toast = useToast();

  const editingId = Number(id ?? 0);
  const isEditMode = Number.isInteger(editingId) && editingId > 0;
  const suppliersPath = location.pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers'
    : '/suppliers';
  const discountsPath = location.pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers/discounts'
    : '/suppliers/discounts';

  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [supplierId, setSupplierId] = useState('');
  const [supplierModalOpen, setSupplierModalOpen] = useState(false);
  const [supplierQuery, setSupplierQuery] = useState('');
  const [supplierSearchMode, setSupplierSearchMode] =
    useState<SupplierSearchMode>('name');
  const [incomingOptions, setIncomingOptions] = useState<IncomingOption[]>([]);
  const [incomingId, setIncomingId] = useState('');
  const [incomingQuery, setIncomingQuery] = useState('');
  const [incomingDateFilter, setIncomingDateFilter] = useState('');
  const [incomingModalOpen, setIncomingModalOpen] = useState(false);
  const [expandedIncomingId, setExpandedIncomingId] = useState<number | null>(
    null,
  );
  const [incomingLinesMap, setIncomingLinesMap] = useState<Record<number, IncomingLine[]>>(
    {},
  );
  const [incomingLinesLoadingId, setIncomingLinesLoadingId] = useState<number | null>(
    null,
  );
  const [leftLines, setLeftLines] = useState<IncomingLine[]>([]);
  const [discountPercent, setDiscountPercent] = useState('');
  const [loadingIncomings, setLoadingIncomings] = useState(false);
  const [loadingLines, setLoadingLines] = useState(false);
  const [loadingPrefill, setLoadingPrefill] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);
  const [pendingIncomingId, setPendingIncomingId] = useState<number | null>(null);

  const prefilledDiscountIdRef = useRef<number | null>(null);
  const prefillInFlightIdRef = useRef<number | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const supplierList = await fetchSupplierOptions();
        setSuppliers(supplierList);
        setLoadError(null);
      } catch (error) {
        setSuppliers([]);
        setLoadError(
          resolveErrorMessage(error, "Ta'minotchilar ro'yxatini yuklab bo'lmadi"),
        );
      }
    })();
  }, [reloadToken]);

  useEffect(() => {
    if (!isEditMode) {
      prefilledDiscountIdRef.current = null;
      prefillInFlightIdRef.current = null;
      return;
    }
    if (prefilledDiscountIdRef.current === editingId) return;
    if (prefillInFlightIdRef.current === editingId) return;

    prefillInFlightIdRef.current = editingId;
    setLoadingPrefill(true);
    void fetchSupplierDiscountById(editingId)
      .then((detail) => {
        if (!detail) {
          setLoadError("Tahrirlanadigan chegirma topilmadi");
          return;
        }
        setSupplierId(String(detail.supplierId));
        setPendingIncomingId(Number(detail.purchaseReceiptId));
        setDiscountPercent(String(Number(detail.discountPercent || 0)));
        prefilledDiscountIdRef.current = editingId;
        setLoadError(null);
      })
      .catch((error) => {
        setLoadError(resolveErrorMessage(error, "Chegirma hujjatini yuklab bo'lmadi"));
      })
      .finally(() => {
        if (prefillInFlightIdRef.current === editingId) {
          prefillInFlightIdRef.current = null;
        }
        setLoadingPrefill(false);
      });
  }, [editingId, isEditMode, reloadToken]);

  useEffect(() => {
    if (!supplierId) return;
    setLoadingIncomings(true);
    setIncomingOptions([]);
    setIncomingId('');
    setExpandedIncomingId(null);
    setIncomingLinesMap({});
    setIncomingLinesLoadingId(null);
    setLeftLines([]);
    void fetchIncomingOptions(Number(supplierId))
      .then(setIncomingOptions)
      .catch((error) => {
        setIncomingOptions([]);
        toast.error(
          resolveErrorMessage(error, "Kirim hujjatlari ro'yxatini yuklab bo'lmadi"),
        );
      })
      .finally(() => setLoadingIncomings(false));
  }, [supplierId, toast]);

  useEffect(() => {
    if (!pendingIncomingId || incomingOptions.length === 0) return;
    const matched = incomingOptions.find((item) => item.id === pendingIncomingId);
    if (matched) {
      setIncomingId(String(matched.id));
      setPendingIncomingId(null);
    }
  }, [incomingOptions, pendingIncomingId]);

  useEffect(() => {
    if (!incomingId) return;
    setLoadingLines(true);
    setLeftLines([]);
    void fetchIncomingLines(Number(incomingId))
      .then(setLeftLines)
      .catch((error) => {
        setLeftLines([]);
        toast.error(resolveErrorMessage(error, "Kirim mahsulotlarini yuklab bo'lmadi"));
      })
      .finally(() => setLoadingLines(false));
  }, [incomingId, toast]);

  return {
    navigate,
    toast,
    isEditMode,
    editingId,
    suppliersPath,
    discountsPath,
    suppliers,
    supplierId,
    supplierModalOpen,
    supplierQuery,
    supplierSearchMode,
    incomingOptions,
    incomingId,
    incomingQuery,
    incomingDateFilter,
    incomingModalOpen,
    expandedIncomingId,
    incomingLinesMap,
    incomingLinesLoadingId,
    leftLines,
    discountPercent,
    loadingIncomings,
    loadingLines,
    loadingPrefill,
    loadError,
    retryLoad: () => {
      setLoadError(null);
      prefilledDiscountIdRef.current = null;
      prefillInFlightIdRef.current = null;
      setReloadToken((prev) => prev + 1);
    },
    setSupplierId,
    setSupplierModalOpen,
    setSupplierQuery,
    setSupplierSearchMode,
    setIncomingId,
    setIncomingQuery,
    setIncomingDateFilter,
    setIncomingModalOpen,
    setExpandedIncomingId,
    setIncomingLinesMap,
    setIncomingLinesLoadingId,
    setDiscountPercent,
  };
}
