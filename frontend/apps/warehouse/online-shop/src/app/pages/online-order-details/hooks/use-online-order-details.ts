import { useMemo } from 'react';
import { useOnlineOrderDetailsActions } from './use-online-order-details-actions';
import { useOnlineOrderDetailsEditableItems } from './use-online-order-details-editable-items';
import { useOnlineOrderDetailsLoader } from './use-online-order-details-loader';

export function useOnlineOrderDetails(
  orderId: string | undefined,
  params?: { from?: string | null; refundId?: string | null },
) {
  const isCreateMode = false;
  const fromRefunds = params?.from === 'refunds';

  const loader = useOnlineOrderDetailsLoader({
    orderId,
    fromRefunds,
    refundId: params?.refundId,
  });

  const actions = useOnlineOrderDetailsActions({
    order: loader.order,
    refundContext: loader.refundContext,
    isCreateMode,
    setOrder: loader.setOrder,
    setRefundContext: loader.setRefundContext,
  });

  const editable = useOnlineOrderDetailsEditableItems(loader.order, isCreateMode);

  const showRefundActions = useMemo(
    () =>
      !isCreateMode &&
      fromRefunds &&
      actions.refundActions.length > 0,
    [actions.refundActions.length, fromRefunds, isCreateMode],
  );

  const showOrderStatusActions = useMemo(
    () =>
      !isCreateMode &&
      !fromRefunds &&
      loader.order?.status === 'sotilgan',
    [fromRefunds, isCreateMode, loader.order?.status],
  );

  return {
    isCreateMode,
    fromRefunds,
    order: loader.order,
    refundContext: loader.refundContext,
    loading: loader.loading,
    error: loader.error,
    retryLoad: loader.retryLoad,
    statusUpdating: actions.statusUpdating,
    refundActionLoading: actions.refundActionLoading,
    refundActions: actions.refundActions,
    updateOrderStatus: actions.updateOrderStatus,
    cancelOrder: actions.cancelOrder,
    processRefundAction: actions.processRefundAction,
    editableItems: editable.editableItems,
    orderItemsSum: editable.orderItemsSum,
    addEditableRow: editable.addEditableRow,
    removeEditableRow: editable.removeEditableRow,
    updateEditableRow: editable.updateEditableRow,
    showRefundActions,
    showOrderStatusActions,
  };
}
