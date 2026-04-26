import { useCallback, useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';
import type {
  OnlineOrderRefundContext,
  RefundStatus,
} from '../types/online-order-details.types';
import {
  cancelOnlineOrder,
  confirmOnlineOrderPayment,
  deliverOnlineOrder,
  fetchOnlineOrder,
  fetchOnlineOrderRefundContext,
  processOnlineOrderRefund,
} from '../services/online-order-details.api';

type UseOnlineOrderDetailsActionsParams = {
  order: OnlineOrderRow | null;
  refundContext: OnlineOrderRefundContext | null;
  isCreateMode: boolean;
  setOrder: (order: OnlineOrderRow | null) => void;
  setRefundContext: (value: OnlineOrderRefundContext | null) => void;
};

export type RefundActionOption = {
  status: RefundStatus;
  label: string;
  tone?: 'danger';
};

function buildRefundActions(status: RefundStatus): RefundActionOption[] {
  if (status === 'requested') {
    return [
      { status: 'approved', label: 'Tasdiqlash' },
      { status: 'cancelled', label: 'Bekor qilish', tone: 'danger' },
    ];
  }
  if (status === 'approved') {
    return [
      { status: 'received', label: "Mahsulot qaytarib olindi" },
    ];
  }
  if (status === 'received') {
    return [
      { status: 'paid', label: "To'landi" },
    ];
  }
  return [];
}

function actionSuccessText(status: RefundStatus): string {
  if (status === 'approved') return "Qaytarish so'rovi tasdiqlandi.";
  if (status === 'received') return "Mahsulot qaytarib olindi deb belgilandi.";
  if (status === 'paid') return "Qaytarish to'lovi yakunlandi.";
  if (status === 'cancelled') return "Qaytarish so'rovi bekor qilindi.";
  return "Qaytarish holati yangilandi.";
}

export function useOnlineOrderDetailsActions({
  order,
  refundContext,
  isCreateMode,
  setOrder,
  setRefundContext,
}: UseOnlineOrderDetailsActionsParams) {
  const toast = useToast();
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [refundActionLoading, setRefundActionLoading] = useState(false);
  const refundActions = buildRefundActions(refundContext?.status ?? 'cancelled');

  const updateOrderStatus = useCallback(
    async (nextStatus: OnlineOrderRow['status']): Promise<boolean> => {
      if (!order || isCreateMode || statusUpdating) return false;
      if (order.status === nextStatus) return true;

      const id = Number(order.id);
      if (!Number.isFinite(id) || id <= 0) return false;

      try {
        setStatusUpdating(true);

        if (nextStatus === 'sotilgan') {
          if (order.status !== 'yangi') {
            toast.warning("To'langan holatiga o'tish uchun buyurtma yangi bo'lishi kerak.");
            return false;
          }
          await confirmOnlineOrderPayment(id);
          toast.success("Buyurtma to'landi.");
        } else if (nextStatus === 'yetkazildi') {
          if (order.status !== 'sotilgan') {
            toast.warning("Yetkazildi holatiga o'tish uchun buyurtma avval to'langan bo'lishi kerak.");
            return false;
          }
          await deliverOnlineOrder(id);
          toast.success('Buyurtma yetkazildi.');
        } else {
          toast.warning("Bu statusga qo'lda o'tkazish qo'llab-quvvatlanmaydi.");
          return false;
        }

        setOrder(await fetchOnlineOrder(id));
        return true;
      } catch {
        toast.error("Statusni yangilab bo'lmadi.");
        return false;
      } finally {
        setStatusUpdating(false);
      }
    },
    [isCreateMode, order, setOrder, statusUpdating, toast],
  );

  const cancelOrder = useCallback(async (): Promise<boolean> => {
    if (!order || isCreateMode || statusUpdating) return false;
    const id = Number(order.id);
    if (!Number.isFinite(id) || id <= 0) return false;

    try {
      setStatusUpdating(true);
      await cancelOnlineOrder(id);
      setOrder(await fetchOnlineOrder(id));
      toast.success('Buyurtma bekor qilindi.');
      return true;
    } catch {
      toast.error("Buyurtmani bekor qilib bo'lmadi.");
      return false;
    } finally {
      setStatusUpdating(false);
    }
  }, [isCreateMode, order, setOrder, statusUpdating, toast]);

  const processRefundAction = useCallback(
    async (targetStatus: RefundStatus): Promise<boolean> => {
      if (!order || !refundContext || refundActionLoading || statusUpdating) {
        return false;
      }
      if (!buildRefundActions(refundContext.status).some((item) => item.status === targetStatus)) {
        toast.warning("Qaytarish so'rovi bu holatda o'zgartirilmaydi.");
        return false;
      }

      const id = Number(order.id);
      if (!Number.isFinite(id) || id <= 0) return false;

      try {
        setRefundActionLoading(true);
        await processOnlineOrderRefund(
          id,
          refundContext.refundId,
          targetStatus,
          order.paymentType,
        );
        setRefundContext(await fetchOnlineOrderRefundContext(id, refundContext.refundId));
        toast.success(actionSuccessText(targetStatus));
        return true;
      } catch {
        toast.error("Qaytarish so'rovini yangilab bo'lmadi.");
        return false;
      } finally {
        setRefundActionLoading(false);
      }
    },
    [order, refundActionLoading, refundContext, setRefundContext, statusUpdating, toast],
  );

  return {
    statusUpdating,
    refundActionLoading,
    refundActions,
    updateOrderStatus,
    cancelOrder,
    processRefundAction,
  };
}
