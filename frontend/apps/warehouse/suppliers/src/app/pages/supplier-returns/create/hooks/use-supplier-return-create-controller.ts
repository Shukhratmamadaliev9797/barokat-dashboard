import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useToast, type SupplierSearchMode } from '@frontend-nx2/ui';
import type { InventoryProductSearchMode } from '@frontend-nx2/ui';
import {
  type ProductSearchItem,
  type SupplierOption,
} from '../../services/supplier-returns.api';
import type { ReturnLine, SupplierReturnCreateController } from '../types';
import { EMPTY_LINE, resolveSupplierReturnPaths, toNumber } from '../utils';
import {
  loadSupplierOptions,
  loadSupplierReturnForEdit,
  searchSupplierProducts,
} from './supplier-return-create-loaders';
import { useSupplierReturnCreateDerived } from './use-supplier-return-create-derived';
import { useSupplierReturnCreateLineActions } from './use-supplier-return-create-line-actions';
import { saveSupplierReturnDocument } from './supplier-return-create-save';
export function useSupplierReturnCreateController(): SupplierReturnCreateController {
  const navigate = useNavigate();
  const location = useLocation();
  const { id: routeId } = useParams();
  const toast = useToast();
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const editReturnId = Number(routeId ?? 0);
  const isEditMode = Number.isInteger(editReturnId) && editReturnId > 0;
  const { suppliersPath, returnsPath } = resolveSupplierReturnPaths(location.pathname);

  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [selectedSupplierId, setSelectedSupplierId] = useState('');
  const [supplierSearchOpen, setSupplierSearchOpen] = useState(false);
  const [supplierSearchQuery, setSupplierSearchQuery] = useState('');
  const [supplierSearchMode, setSupplierSearchMode] = useState<SupplierSearchMode>('name');
  const [paymentType, setPaymentType] = useState<"So'm" | 'Dollar' | 'Karta'>("So'm");
  const [lines, setLines] = useState<ReturnLine[]>([EMPTY_LINE(1)]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchForLineId, setSearchForLineId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<InventoryProductSearchMode>('name');
  const [searchStatus, setSearchStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [searchItems, setSearchItems] = useState<ProductSearchItem[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);
  const supplierLoadErrorToastShownRef = useRef(false);
  const searchErrorToastShownRef = useRef(false);
  const editPrefillDoneForIdRef = useRef<number | null>(null);
  useEffect(() => {
    let isActive = true;
    setLoadError(null);
    void (async () => {
      try {
        const list = await loadSupplierOptions();
        if (!isActive) return;
        setSuppliers(list);
        supplierLoadErrorToastShownRef.current = false;
        if (!isEditMode) setLoadingInitial(false);
      } catch (error) {
        if (!isActive) return;
        setSuppliers([]);
        if (!isEditMode) setLoadingInitial(false);
        setLoadError(
          error instanceof Error && error.message.trim()
            ? error.message
            : "Ta'minotchilar ro'yxatini yuklab bo'lmadi",
        );
        if (supplierLoadErrorToastShownRef.current) return;
        supplierLoadErrorToastShownRef.current = true;
      }
    })();
    return () => {
      isActive = false;
    };
  }, [isEditMode, reloadToken]);
  useEffect(() => {
    if (!isEditMode || editPrefillDoneForIdRef.current === editReturnId) return;
    let isActive = true;
    setLoadingInitial(true);
    setLoadError(null);
    void (async () => {
      try {
        const detail = await loadSupplierReturnForEdit(editReturnId);
        if (!isActive) return;
        if (!detail) {
          setLoadError('Tahrirlash uchun tovar qaytarish topilmadi');
          setLoadingInitial(false);
          return;
        }
        setSelectedSupplierId(detail.supplierId);
        setPaymentType(detail.paymentType);
        setLines(detail.lines);
        editPrefillDoneForIdRef.current = editReturnId;
        setLoadingInitial(false);
      } catch {
        if (!isActive) return;
        setLoadError("Tahrirlash uchun tovar qaytarish ma'lumotini yuklab bo'lmadi");
        setLoadingInitial(false);
      }
    })();
    return () => {
      isActive = false;
    };
  }, [editReturnId, isEditMode, reloadToken, toast]);
  useEffect(() => {
    if ((!searchOpen || !searchQuery.trim()) && (!searchOpen || !selectedSupplierId)) {
      setSearchItems([]);
      setSearchStatus('idle');
      searchErrorToastShownRef.current = false;
      return;
    }
    const timer = window.setTimeout(async () => {
      setSearchStatus('loading');
      try {
        const result = await searchSupplierProducts(
          selectedSupplierId,
          searchQuery,
          searchMode,
        );
        setSearchItems(result);
        setSearchStatus('success');
        searchErrorToastShownRef.current = false;
      } catch {
        setSearchStatus('error');
        if (!searchErrorToastShownRef.current) {
          toast.error('Mahsulotlarni qidirishda xatolik yuz berdi');
          searchErrorToastShownRef.current = true;
        }
      }
    }, 220);
    return () => window.clearTimeout(timer);
  }, [searchOpen, searchMode, searchQuery, selectedSupplierId, toast]);
  const {
    total,
    totalQty,
    filteredSupplierItems,
    selectedSupplierName,
    currentUserName,
  } = useSupplierReturnCreateDerived({
    currentUser,
    suppliers,
    selectedSupplierId,
    supplierSearchQuery,
    supplierSearchMode,
    lines,
  });
  const lineActions = useSupplierReturnCreateLineActions({
    selectedSupplierId,
    lines,
    setLines,
    searchForLineId,
    setSearchForLineId,
    setSearchQuery,
    setSearchOpen,
    setSupplierSearchMode,
    setSupplierSearchQuery,
    setSupplierSearchOpen,
    setSelectedSupplierId,
    toast,
  });
  const save = () => {
    if (!selectedSupplierId) return toast.error("Ta'minotchini tanlang");
    const validLines = lines.filter((line) => line.productId && toNumber(line.qty) > 0);
    if (validLines.length === 0) return toast.error('Kamida bitta mahsulot va miqdor kiriting');
    setIsSaving(true);
    void (async () => {
      try {
        const status = await saveSupplierReturnDocument({
          selectedSupplierId,
          paymentType,
          lines: validLines,
          isEditMode,
          editReturnId,
        });
        toast.success(
          status === 'updated'
            ? 'Tovar qaytarish hujjati yangilandi'
            : 'Tovar qaytarish hujjati saqlandi',
        );
        navigate(returnsPath);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Saqlashda xatolik yuz berdi');
      } finally { setIsSaving(false); }
    })();
  };
  return {
    isEditMode, isSaving, loadingInitial, loadError, suppliersPath, returnsPath, paymentType, setPaymentType,
    lines, totalQty, total, addLine: lineActions.addLine, removeLine: lineActions.removeLine, updateLine: lineActions.updateLine, save, openSearch: lineActions.openSearch,
    searchOpen, searchQuery, setSearchQuery, searchMode, setSearchMode, searchStatus,
    searchItems, onSelectProduct: lineActions.onSelectProduct, setSearchOpen, supplierSearchOpen, supplierSearchQuery,
    setSupplierSearchQuery, supplierSearchMode, setSupplierSearchMode, filteredSupplierItems,
    selectedSupplierId, selectedSupplierName, openSupplierSearch: lineActions.openSupplierSearch, onSelectSupplier: lineActions.onSelectSupplier, currentUserName,
    retryLoad: async () => {
      setLoadError(null);
      setLoadingInitial(true);
      editPrefillDoneForIdRef.current = null;
      setReloadToken((prev) => prev + 1);
    },
  };
}
