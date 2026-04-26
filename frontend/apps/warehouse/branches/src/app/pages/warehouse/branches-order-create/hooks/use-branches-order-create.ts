import { useCallback, useState } from 'react';
import { submitBranchesOrderCreate } from './branches-order-create-submit';
import { useBranchesOrderCreateBootstrap } from './use-branches-order-create-bootstrap';
import { useBranchesOrderCreateLines } from './use-branches-order-create-lines';
import { useBranchesOrderCreateMode } from './use-branches-order-create-mode';
import { useBranchesOrderCreateSearch } from './use-branches-order-create-search';

export function useBranchesOrderCreate() {
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { isEditMode, editRequestId } = useBranchesOrderCreateMode();
  const {
    branches,
    userLabel,
    selectedBranchId,
    setSelectedBranchId,
    editableItems,
    setEditableItems,
    prefillLoading,
    editOriginalStatus,
    sourceWarehouseId,
  } = useBranchesOrderCreateBootstrap({
    isEditMode,
    editRequestId,
    onError: setError,
  });

  const {
    search,
    setSearch,
    itemType,
    setItemType,
    categoryId,
    setCategoryId,
    categoryOptions,
    searchResults,
    searching,
    loadingMoreResults,
    hasMoreResults,
    loadMoreResults,
  } = useBranchesOrderCreateSearch();

  const {
    orderItemsSum,
    addLine,
    removeLineByItem,
    updateEditableRow,
    removeEditableRow,
  } = useBranchesOrderCreateLines({
    editableItems,
    setEditableItems,
  });

  const submit = useCallback(async () => {
    setSubmitting(true);
    setError('');

    const result = await submitBranchesOrderCreate({
      selectedBranchId,
      editableItems,
      isEditMode,
      editRequestId,
      sourceWarehouseId,
    });

    if (!result.success) {
      setError(result.message ?? "Buyurtmani saqlab bo'lmadi");
    }

    setSubmitting(false);
    return result;
  }, [
    editRequestId,
    editableItems,
    isEditMode,
    selectedBranchId,
    sourceWarehouseId,
  ]);

  return {
    isEditMode,
    editOriginalStatus,
    prefillLoading,
    branches,
    userLabel,
    selectedBranchId,
    setSelectedBranchId,
    search,
    setSearch,
    itemType,
    setItemType,
    categoryId,
    setCategoryId,
    categoryOptions,
    searchResults,
    searching,
    loadingMoreResults,
    hasMoreResults,
    loadMoreResults,
    editableItems,
    orderItemsSum,
    submitting,
    error,
    addLine,
    removeLineByItem,
    updateEditableRow,
    removeEditableRow,
    submit,
  };
}
