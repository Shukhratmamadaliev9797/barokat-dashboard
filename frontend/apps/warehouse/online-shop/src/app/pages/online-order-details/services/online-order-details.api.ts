import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';
import type { OnlineOrderRefundContext } from '../types/online-order-details.types';
import type {
  BackendOrder,
  BackendRefund,
} from './online-order-details.api.types';
import type { RefundStatus } from '../types/online-order-details.types';
import {
  gatewayApiBase,
  mapOrder,
  mapRefund,
  toArray,
  toObject,
} from './online-order-details.api.helpers';

async function postAction(endpoint: string, payload: Record<string, unknown>) {
  const response = await fetch(endpoint, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) throw new Error(`HTTP ${response.status}`);
}

function parseName(payload: unknown): string | null {
  const data = toObject<{ name?: unknown }>(payload);
  if (!data || typeof data.name !== 'string') return null;
  const normalized = data.name.trim();
  return normalized.length > 0 ? normalized : null;
}

function toPositiveInt(value: unknown): number | null {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

function toNonNegativeNumber(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return null;
  return Math.max(0, parsed);
}

type ActiveDiscountMeta = {
  id: number;
  name: string | null;
  discountType: string | null;
  discountValue: number | null;
};

function parseActiveDiscount(payload: unknown): ActiveDiscountMeta | null {
  const data = toObject<{
    id?: unknown;
    name?: unknown;
    discountType?: unknown;
    discountValue?: unknown;
  }>(payload);
  if (!data) return null;

  const id = toPositiveInt(data.id);
  if (id === null) return null;

  const name =
    typeof data.name === 'string' && data.name.trim().length > 0
      ? data.name.trim()
      : null;
  const discountType =
    typeof data.discountType === 'string' && data.discountType.trim().length > 0
      ? data.discountType.trim()
      : null;

  return {
    id,
    name,
    discountType,
    discountValue: toNonNegativeNumber(data.discountValue),
  };
}

async function fetchDiscountNameById(id: number): Promise<string | null> {
  try {
    const response = await fetch(`${gatewayApiBase()}/online-discounts/${id}`, {
      credentials: 'include',
    });
    if (!response.ok) return null;
    const payload = await response.json().catch(() => null);
    return parseName(payload);
  } catch {
    return null;
  }
}

async function fetchActiveDiscountByVariantId(
  variantId: number,
): Promise<ActiveDiscountMeta | null> {
  try {
    const response = await fetch(
      `${gatewayApiBase()}/online-discounts/public/active/${variantId}`,
      {
        credentials: 'include',
      },
    );
    if (!response.ok) return null;
    const payload = await response.json().catch(() => null);
    return parseActiveDiscount(payload);
  } catch {
    return null;
  }
}

async function fetchCouponNameById(id: number): Promise<string | null> {
  try {
    const response = await fetch(`${gatewayApiBase()}/online-coupons/${id}`, {
      credentials: 'include',
    });
    if (!response.ok) return null;
    const payload = await response.json().catch(() => null);
    return parseName(payload);
  } catch {
    return null;
  }
}

async function enrichOrderPromotionMeta(order: OnlineOrderRow): Promise<OnlineOrderRow> {
  const discountIds = [...new Set(
    order.items
      .map((item) => Number(item.discountId))
      .filter((id) => Number.isInteger(id) && id > 0),
  )];
  const variantIdsForDiscountFill = [...new Set(
    order.items
      .map((item) => {
        const hasAnyDiscountSignal =
          (item.lineDiscountTotal ?? 0) > 0 ||
          item.originalPrice > item.discountPrice ||
          Boolean(item.discountId) ||
          Boolean(item.discountType) ||
          item.discountValue !== null && item.discountValue !== undefined;
        const needsDiscountMeta =
          !item.discountId || !item.discountType || item.discountValue === null || item.discountValue === undefined;
        if (!hasAnyDiscountSignal || !needsDiscountMeta) return null;
        return toPositiveInt(item.productCode);
      })
      .filter((value): value is number => value !== null),
  )];

  const rawCouponId = Number(order.couponId);
  const couponId =
    Number.isInteger(rawCouponId) && rawCouponId > 0 ? rawCouponId : null;

  if (discountIds.length === 0 && variantIdsForDiscountFill.length === 0 && couponId === null) {
    return order;
  }

  const discountNamePairs = await Promise.all(
    discountIds.map(async (id) => [id, await fetchDiscountNameById(id)] as const),
  );
  const discountNameById = new Map<number, string | null>(discountNamePairs);
  const fallbackDiscountPairs = await Promise.all(
    variantIdsForDiscountFill.map(async (variantId) => [
      variantId,
      await fetchActiveDiscountByVariantId(variantId),
    ] as const),
  );
  const fallbackDiscountByVariantId = new Map<number, ActiveDiscountMeta | null>(
    fallbackDiscountPairs,
  );
  const couponName = couponId === null ? null : await fetchCouponNameById(couponId);

  return {
    ...order,
    couponName: couponName ?? order.couponName ?? null,
    items: order.items.map((item) => {
      const rawDiscountId = Number(item.discountId);
      const discountId =
        Number.isInteger(rawDiscountId) && rawDiscountId > 0 ? rawDiscountId : null;
      const variantId = toPositiveInt(item.productCode);
      const fallbackMeta =
        variantId !== null
          ? fallbackDiscountByVariantId.get(variantId) ?? null
          : null;

      return {
        ...item,
        discountId: discountId ?? fallbackMeta?.id ?? null,
        discountType: item.discountType ?? fallbackMeta?.discountType ?? null,
        discountValue:
          item.discountValue !== undefined && item.discountValue !== null
            ? item.discountValue
            : fallbackMeta?.discountValue ?? null,
        discountName:
          discountId !== null
            ? discountNameById.get(discountId) ?? item.discountName ?? null
            : item.discountName ?? fallbackMeta?.name ?? null,
      };
    }),
  };
}

export async function fetchOnlineOrder(id: number): Promise<OnlineOrderRow> {
  const response = await fetch(`${gatewayApiBase()}/online-orders/${id}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const payload = await response.json().catch(() => null);
  const data = toObject<BackendOrder>(payload);
  if (!data || !data.id) throw new Error('Invalid payload');
  const mapped = mapOrder(data);
  return enrichOrderPromotionMeta(mapped);
}

export async function confirmOnlineOrderPayment(id: number): Promise<void> {
  await postAction(`${gatewayApiBase()}/online-orders/public/${id}/confirm-payment`, {
    paymentProvider: 'manual',
  });
}

export async function deliverOnlineOrder(id: number): Promise<void> {
  await postAction(`${gatewayApiBase()}/online-orders/${id}/deliver`, {
    reason: 'Admin tomonidan yetkazilgan deb belgilandi',
  });
}

export async function cancelOnlineOrder(id: number): Promise<void> {
  await postAction(`${gatewayApiBase()}/online-orders/public/${id}/cancel`, {
    reason: 'Admin tomonidan bekor qilindi',
  });
}

export async function fetchOnlineOrderRefundContext(
  orderId: number,
  refundId: number,
): Promise<OnlineOrderRefundContext | null> {
  const response = await fetch(`${gatewayApiBase()}/online-orders/${orderId}/refunds`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const payload = await response.json().catch(() => null);
  const refunds = toArray<BackendRefund>(payload);
  return mapRefund(refunds, refundId);
}

export async function processOnlineOrderRefund(
  orderId: number,
  refundId: number,
  targetStatus: RefundStatus,
  provider?: string,
): Promise<void> {
  await postAction(`${gatewayApiBase()}/online-orders/${orderId}/refunds/${refundId}/process`, {
    provider: provider?.trim() || 'manual',
    targetStatus,
  });
}
