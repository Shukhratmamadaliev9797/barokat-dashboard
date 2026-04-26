import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  createBranchWarehouseTransfer,
  fetchBranches,
  fetchBranchWarehouseTransferById,
  type BranchItem,
  updateBranchWarehouseTransfer,
} from '../../../../services/branches.api';
import { fetchCurrentUserLabel } from '../../branches-order-details/api';
import { useTransferEditableItems } from './use-transfer-editable-items';
import { useTransferSearch } from './use-transfer-search';
import {
  buildTransferLines,
  prefillEditableLines,
  validateSelectedBranch,
  validateStockForCreateMode,
} from '../utils';
import type { SubmitResult } from '../types';

export function useBranchesTransferCreate() {
  const { transferId } = useParams<{ transferId: string }>();
  const editTransferId = Number(transferId ?? 0);
  const isEditMode = Number.isInteger(editTransferId) && editTransferId > 0;
  const [branches, setBranches] = useState<BranchItem[]>([]);
  const [userLabel, setUserLabel] = useState('-');
  const [selectedBranchId, setSelectedBranchId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loadingInitial, setLoadingInitial] = useState(false);
  const [error, setError] = useState('');
  const searchState = useTransferSearch();
  const linesState = useTransferEditableItems();
  const { setEditableItems } = linesState;

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoadingInitial(true);
        const [branchRows, currentUser] = await Promise.all([
          fetchBranches(),
          fetchCurrentUserLabel(),
        ]);
        if (cancelled) return;
        setBranches(branchRows);
        setUserLabel(currentUser);
        if (!isEditMode) return;

        const doc = await fetchBranchWarehouseTransferById(editTransferId);
        if (cancelled) return;
        if (!doc) return setError("Tahrirlash uchun o'tkazma topilmadi");
        if (doc.status !== 'transferred') {
          return setError("Faqat o'tkazma qilingan holatdagi hujjat tahrirlanadi");
        }

        setSelectedBranchId(String(doc.branchId ?? ''));
        const prefilled = await prefillEditableLines(Array.isArray(doc.lines) ? doc.lines : []);
        if (!cancelled) setEditableItems(prefilled);
      } catch {
        if (!cancelled) setError("Filiallar ro'yxatini yuklab bo'lmadi");
      } finally {
        if (!cancelled) setLoadingInitial(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [editTransferId, isEditMode, setEditableItems]);

  const submit = async (): Promise<SubmitResult> => {
    const branchValidation = validateSelectedBranch(selectedBranchId);
    if (!branchValidation.branchId) {
      const message = branchValidation.message ?? "Qayerga (fillial) tanlang";
      setError(message);
      return { success: false, message };
    }

    const stockValidation = validateStockForCreateMode(
      linesState.editableItems,
      isEditMode,
    );
    if (stockValidation) {
      setError(stockValidation);
      return { success: false, message: stockValidation };
    }

    const lines = buildTransferLines(linesState.editableItems);
    if (lines.length === 0) {
      const message = "Tanlangan mahsulotlar to'ldirilishi shart";
      setError(message);
      return { success: false, message };
    }

    setSubmitting(true);
    setError('');
    try {
      const payload = {
        branchId: branchValidation.branchId,
        sourceWarehouseId: 1,
        lines,
      };
      if (isEditMode) {
        await updateBranchWarehouseTransfer(editTransferId, payload);
      } else {
        await createBranchWarehouseTransfer(branchValidation.branchId, {
          sourceWarehouseId: 1,
          lines,
        });
      }
      return { success: true };
    } catch (errorValue) {
      const message =
        errorValue instanceof Error
          ? errorValue.message
          : isEditMode
            ? "O'tkazmani tahrirlab bo'lmadi"
            : "O'tkazmani saqlab bo'lmadi";
      setError(message);
      return { success: false, message };
    } finally {
      setSubmitting(false);
    }
  };

  return {
    branches,
    userLabel,
    selectedBranchId,
    setSelectedBranchId,
    search: searchState.search,
    setSearch: searchState.setSearch,
    searchResults: searchState.searchResults,
    searching: searchState.searching,
    loadingMoreResults: searchState.loadingMoreResults,
    hasMoreResults: searchState.hasMoreResults,
    loadMoreResults: searchState.loadMoreResults,
    editableItems: linesState.editableItems,
    orderItemsSum: linesState.orderItemsSum,
    submitting,
    loadingInitial,
    error,
    isEditMode,
    addLine: linesState.addLine,
    removeLineByItem: linesState.removeLineByItem,
    updateEditableRow: linesState.updateEditableRow,
    removeEditableRow: linesState.removeEditableRow,
    submit,
  };
}
