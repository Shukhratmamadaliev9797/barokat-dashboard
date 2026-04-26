import { useMemo } from 'react';
import { createNewOrderTemplate, lineTotal } from '../../branches-orders/data';
import { lineTotalFromEditable } from '../utils';
import { useOrderDetailsCurrentUserLabel } from './use-order-details-current-user';
import { useOrderDetailsEditableItems } from './use-order-details-editable';
import { useOrderDetailsPrefill } from './use-order-details-prefill';
import { useOrderDetailsQuery } from './use-order-details-query';
import { useOrderDetailsStatusUpdater } from './use-order-details-status-updater';

export function useBranchesOrderDetails(orderId: string | undefined) {
  const {
    isCreateMode,
    requestIdFromQuery,
    branchIdFromQuery,
    activeRequestId,
    isPrefillMode,
  } = useOrderDetailsQuery(orderId);

  const currentUserLabel = useOrderDetailsCurrentUserLabel();

  const {
    prefillOrder,
    setPrefillOrder,
    prefillLoading,
    prefillError,
    requestNumber,
    requestTypeLabel,
    sourceWarehouseId,
    requestedByLabel,
    requestStatus,
    setRequestStatus,
    retryLoad,
  } = useOrderDetailsPrefill({
    activeRequestId,
    branchIdFromQuery,
    currentUserLabel,
  });

  const order = useMemo(() => {
    if (isCreateMode) return prefillOrder ?? createNewOrderTemplate();
    return prefillOrder;
  }, [isCreateMode, prefillOrder]);

  const {
    editableItems,
    addEditableRow,
    removeEditableRow,
    updateEditableRow,
  } = useOrderDetailsEditableItems(order, isCreateMode);

  const {
    statusUpdating,
    statusError,
    updateStatus,
  } = useOrderDetailsStatusUpdater({
    activeRequestId,
    requestStatus,
    setRequestStatus,
    setPrefillOrder,
  });

  const orderItemsSum = useMemo(() => {
    if (isCreateMode) {
      return editableItems.reduce((sum, row) => sum + lineTotalFromEditable(row), 0);
    }
    if (!order) return 0;
    return order.items.reduce((sum, row) => sum + lineTotal(row), 0);
  }, [editableItems, isCreateMode, order]);

  return {
    isCreateMode,
    isPrefillMode,
    requestIdFromQuery,
    order,
    editableItems,
    prefillLoading,
    prefillError,
    requestStatus,
    statusUpdating,
    statusError,
    orderItemsSum,
    requestNumber,
    requestTypeLabel,
    sourceWarehouseId,
    requestedByLabel,
    addEditableRow,
    removeEditableRow,
    updateEditableRow,
    updateStatus,
    retryLoad,
  };
}
