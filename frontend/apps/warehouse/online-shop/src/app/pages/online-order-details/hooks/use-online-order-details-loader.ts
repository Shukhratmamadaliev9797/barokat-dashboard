import { useEffect, useState } from 'react';
import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';
import type { OnlineOrderRefundContext } from '../types/online-order-details.types';
import {
  fetchOnlineOrder,
  fetchOnlineOrderRefundContext,
} from '../services/online-order-details.api';

type UseOnlineOrderDetailsLoaderParams = {
  orderId: string | undefined;
  fromRefunds: boolean;
  refundId: string | null | undefined;
};

export function useOnlineOrderDetailsLoader({
  orderId,
  fromRefunds,
  refundId,
}: UseOnlineOrderDetailsLoaderParams) {
  const [order, setOrder] = useState<OnlineOrderRow | null>(null);
  const [refundContext, setRefundContext] =
    useState<OnlineOrderRefundContext | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let mounted = true;

    const id = Number(orderId);
    const normalizedRefundId = Number(refundId);
    const hasValidRefundId =
      fromRefunds &&
      Number.isFinite(normalizedRefundId) &&
      normalizedRefundId > 0;

    if (!Number.isFinite(id) || id <= 0) {
      setOrder(null);
      setRefundContext(null);
      setLoading(false);
      setError("Buyurtma ID noto'g'ri.");
      return () => {
        mounted = false;
      };
    }

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const [mapped, refund] = await Promise.all([
          fetchOnlineOrder(id),
          hasValidRefundId
            ? fetchOnlineOrderRefundContext(id, normalizedRefundId)
            : Promise.resolve(null),
        ]);
        if (!mounted) return;
        setOrder(mapped);
        setRefundContext(refund);
      } catch {
        if (!mounted) return;
        setOrder(null);
        setRefundContext(null);
        setError("Buyurtma ma'lumotlarini yuklab bo'lmadi");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void load();
    return () => {
      mounted = false;
    };
  }, [fromRefunds, orderId, refundId, reloadTick]);

  return {
    order,
    refundContext,
    loading,
    error,
    setOrder,
    setRefundContext,
    retryLoad: () => setReloadTick((prev) => prev + 1),
  };
}
