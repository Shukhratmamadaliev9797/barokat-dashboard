import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import {
  fetchIncomingDeleteCheck,
  fetchIncomingEditCheck,
  normalizeApiBaseUrl,
  type IncomingDeleteCheckResponse,
  type IncomingEditCheckResponse,
} from '../services';
import type {
  IncomingLocationState,
} from '../types';
import { getShortIncomingBlockReasons } from '../utils';
import { useIncomingListData } from './use-incoming-list-data';

const DEFAULT_PAGE_TITLE = "Kirimlar ro'yhati";
const DEFAULT_ADD_LABEL = "+ Yangi kirim qo'shish";
const DEFAULT_SUPPLIERS_PATH = '/suppliers';
const DEFAULT_INCOMING_PATH = '/suppliers/incoming';
const DEFAULT_INCOMING_CREATE_PATH = '/suppliers/incoming/yangi';
const EMPTY_STATE_TEXT = 'Hozircha kirimlar mavjud emas';

export function useIncomingPageController() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const [supplierSearch, setSupplierSearch] = useState('');
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCheckingEditId, setIsCheckingEditId] = useState<number | null>(null);
  const [isCheckingDeleteId, setIsCheckingDeleteId] = useState<number | null>(
    null,
  );
  const [editBlockInfo, setEditBlockInfo] =
    useState<IncomingEditCheckResponse | null>(null);
  const [deleteBlockInfo, setDeleteBlockInfo] =
    useState<IncomingDeleteCheckResponse | null>(null);

  const isMainWarehousePath = location.pathname.startsWith('/main-warehouse');
  const suppliersPath = isMainWarehousePath
    ? '/main-warehouse/suppliers'
    : DEFAULT_SUPPLIERS_PATH;
  const incomingPath = isMainWarehousePath
    ? '/main-warehouse/suppliers/incoming'
    : DEFAULT_INCOMING_PATH;
  const incomingCreatePath = isMainWarehousePath
    ? '/main-warehouse/suppliers/incoming/yangi'
    : DEFAULT_INCOMING_CREATE_PATH;

  useEffect(() => {
    const state = (location.state ?? null) as IncomingLocationState;
    const message = String(state?.incomingToastSuccess ?? '').trim();
    if (!message) return;

    toast.success(message);
    navigate(location.pathname + location.search, {
      replace: true,
      state: null,
    });
  }, [location.pathname, location.search, location.state, navigate, toast]);

  const { isLoading, loadError, filteredRows, suppliers, reload, retryLoad } = useIncomingListData({
    supplierSearch,
    paymentTypeFilter,
    dateFrom,
    dateTo,
  });

  const shortEditBlockReasons = useMemo(
    () => getShortIncomingBlockReasons(editBlockInfo?.reasons, 'edit'),
    [editBlockInfo?.reasons],
  );

  const shortDeleteBlockReasons = useMemo(
    () => getShortIncomingBlockReasons(deleteBlockInfo?.reasons, 'delete'),
    [deleteBlockInfo?.reasons],
  );

  const handleEdit = useCallback(
    async (id: number) => {
      if (isCheckingEditId !== null) return;
      setIsCheckingEditId(id);
      try {
        const apiBase = normalizeApiBaseUrl();
        const check = await fetchIncomingEditCheck(apiBase, id);
        if (check.editable) {
          navigate(`${incomingPath}/${id}/edit`);
          return;
        }
        setEditBlockInfo(check);
      } catch {
        toast.error("Tahrirlashdan oldin tekshiruvda xatolik yuz berdi");
      } finally {
        setIsCheckingEditId(null);
      }
    },
    [incomingPath, isCheckingEditId, navigate, toast],
  );

  const handleDelete = useCallback(
    async (id: number) => {
      if (isCheckingDeleteId !== null) return;
      setIsCheckingDeleteId(id);
      try {
        const apiBase = normalizeApiBaseUrl();
        const check = await fetchIncomingDeleteCheck(apiBase, id);
        if (check.deletable) {
          setDeleteTargetId(id);
          return;
        }
        setDeleteBlockInfo(check);
      } catch {
        toast.error("O'chirishdan oldin tekshiruvda xatolik yuz berdi");
      } finally {
        setIsCheckingDeleteId(null);
      }
    },
    [isCheckingDeleteId, toast],
  );

  const confirmDelete = useCallback(async () => {
    if (deleteTargetId === null) return;

    setIsDeleting(true);
    try {
      const apiBase = normalizeApiBaseUrl();
      const response = await fetch(`${apiBase}/purchase-receipts/${deleteTargetId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!response.ok) {
        toast.error("Kirimni o'chirishda xatolik yuz berdi");
        return;
      }

      toast.success("Kirim o'chirildi");
      setDeleteTargetId(null);
      await reload();
    } finally {
      setIsDeleting(false);
    }
  }, [deleteTargetId, reload, toast]);

  return {
    navigate,
    pageTitle: DEFAULT_PAGE_TITLE,
    addIncomingLabel: DEFAULT_ADD_LABEL,
    emptyStateText: EMPTY_STATE_TEXT,
    suppliersPath,
    incomingPath,
    incomingCreatePath,
    supplierSearch,
    paymentTypeFilter,
    dateFrom,
    dateTo,
    isLoading,
    loadError,
    filteredRows,
    suppliers,
    deleteTargetId,
    isDeleting,
    editBlockInfo,
    deleteBlockInfo,
    shortEditBlockReasons,
    shortDeleteBlockReasons,
    setSupplierSearch,
    setPaymentTypeFilter,
    setDateFrom,
    setDateTo,
    setEditBlockInfo,
    setDeleteBlockInfo,
    setDeleteTargetId,
    resetFilters: () => {
      setSupplierSearch('');
      setPaymentTypeFilter('');
      setDateFrom('');
      setDateTo('');
    },
    openCreatePage: () => navigate(incomingCreatePath),
    openDetailsPage: (id: number) => navigate(`${incomingPath}/${id}`),
    openSuppliersPage: () => navigate(suppliersPath),
    openIncomingPage: () => navigate(incomingPath),
    handleEdit,
    handleDelete,
    confirmDelete,
    retryLoad,
  };
}
