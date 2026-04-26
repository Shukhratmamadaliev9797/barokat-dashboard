import type {
  OnlineOrderBackendStatus,
  OnlineOrderRow,
  OrderStatusTab,
} from '../types/online-orders.types';

type BackendOrderLine = {
  id?: number;
  bookVariantId?: number;
  titleSnapshot?: string | null;
  quantity?: number;
  unitPrice?: number;
  originalUnitPrice?: number | string;
  finalUnitPrice?: number | string;
  discountId?: number | string | null;
  discountType?: string | null;
  discountValue?: number | string | null;
  discountAmountPerUnit?: number | string;
  lineDiscountTotal?: number | string;
};

type BackendOrder = {
  id: number;
  clientId?: number | null;
  orderNumber?: string;
  createdAt?: string;
  customerName?: string;
  phone?: string | null;
  addressLine?: string;
  region?: string;
  district?: string;
  deliveryType?: 'home' | 'pickup';
  pickupPoint?: string | null;
  status?: string;
  paymentProvider?: string | null;
  subtotal?: number;
  deliveryFee?: number;
  totalBeforeCoupon?: number;
  couponDiscountAmount?: number;
  couponId?: number | string | null;
  couponCode?: string | null;
  couponDiscountType?: string | null;
  couponDiscountValue?: number | string | null;
  total?: number;
  notes?: string | null;
  lines?: BackendOrderLine[];
};

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }
  return [];
}

function normalizeBackendStatus(status?: string): OnlineOrderBackendStatus {
  if (status === 'returned') return 'returned';
  if (status === 'delivered') return 'delivered';
  if (status === 'paid' || status === 'sold') return 'paid';
  if (status === 'failed' || status === 'rejected') return 'failed';
  if (status === 'cancelled') return 'cancelled';
  return 'created';
}

function mapBackendStatusToTab(status?: string): OrderStatusTab {
  const normalized = normalizeBackendStatus(status);
  if (normalized === 'returned') return 'qaytarilgan';
  if (normalized === 'delivered') return 'yetkazildi';
  if (normalized === 'paid') return 'sotilgan';
  if (normalized === 'failed') return 'muvaffaqiyatsiz';
  if (normalized === 'cancelled') return 'bekor-qilingan';
  return 'yangi';
}

function toNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function mapOrder(row: BackendOrder): OnlineOrderRow {
  const statusCode = normalizeBackendStatus(row.status);
  const lines = Array.isArray(row.lines) ? row.lines : [];
  const subtotal = toNumber(row.subtotal);
  const delivery = toNumber(row.deliveryFee);
  const couponDiscountAmount = Math.max(0, toNumber(row.couponDiscountAmount));
  const rawCouponId = Number(row.couponId);
  const couponId =
    Number.isInteger(rawCouponId) && rawCouponId > 0 ? rawCouponId : null;
  const totalBeforeCoupon = toNumber(row.totalBeforeCoupon);
  const fallbackTotalBeforeCoupon =
    totalBeforeCoupon > 0 ? totalBeforeCoupon : subtotal + delivery;
  const total =
    toNumber(row.total) || Math.max(0, fallbackTotalBeforeCoupon - couponDiscountAmount);

  const mappedLines = lines.map((line, index) => {
    const quantity = Math.max(1, toNumber(line.quantity));
    const finalUnitPrice = Math.max(
      0,
      toNumber(line.finalUnitPrice ?? line.unitPrice),
    );
    const originalUnitPrice = Math.max(
      finalUnitPrice,
      toNumber(line.originalUnitPrice ?? line.finalUnitPrice ?? line.unitPrice),
    );
    const rawLineDiscount = Math.max(0, toNumber(line.lineDiscountTotal));
    const lineDiscountTotal =
      rawLineDiscount > 0
        ? rawLineDiscount
        : Math.max(0, (originalUnitPrice - finalUnitPrice) * quantity);
    const rawDiscountId = Number(line.discountId);
    const discountId =
      Number.isInteger(rawDiscountId) && rawDiscountId > 0 ? rawDiscountId : null;
    const discountType = line.discountType?.trim() || null;
    const discountValue =
      line.discountValue === null || line.discountValue === undefined
        ? null
        : Math.max(0, toNumber(line.discountValue));

    return {
      id: Number(line.id ?? index + 1),
      productCode: String(line.bookVariantId ?? '-'),
      productName:
        line.titleSnapshot?.trim() || `Variant #${line.bookVariantId ?? '-'}`,
      quantity,
      originalPrice: originalUnitPrice,
      discountPrice: finalUnitPrice,
      lineDiscountTotal,
      salePrice: finalUnitPrice,
      discountId,
      discountType,
      discountValue,
    };
  });

  const itemDiscountAmount = mappedLines.reduce(
    (sum, line) => sum + line.lineDiscountTotal,
    0,
  );

  return {
    id: Number(row.id),
    clientId:
      row.clientId === null || row.clientId === undefined
        ? null
        : Number.isInteger(Number(row.clientId)) && Number(row.clientId) > 0
          ? Number(row.clientId)
          : null,
    documentNumber: row.orderNumber?.trim() || String(row.id),
    createdAt: row.createdAt || new Date().toISOString(),
    customer: row.customerName?.trim() || '-',
    phone: row.phone?.trim() || '-',
    address: row.addressLine?.trim() || '-',
    region: row.region?.trim() || '',
    district: row.district?.trim() || '',
    deliveryType: row.deliveryType === 'pickup' ? 'pickup' : 'home',
    pickupPoint: row.pickupPoint?.trim() || undefined,
    status: mapBackendStatusToTab(row.status),
    statusCode,
    warehouse: 'Main warehouse',
    operator: '-',
    paymentType: row.paymentProvider?.trim() || '-',
    orderType: 'online',
    onlineAmount: subtotal,
    deliveryAmount: delivery,
    totalAmount: total,
    discountAmount: Math.max(0, itemDiscountAmount + couponDiscountAmount),
    couponDiscountAmount,
    couponId,
    couponCode: row.couponCode?.trim() || null,
    couponDiscountType: row.couponDiscountType?.trim() || null,
    couponDiscountValue:
      row.couponDiscountValue === undefined || row.couponDiscountValue === null
        ? null
        : Math.max(0, toNumber(row.couponDiscountValue)),
    paidAmount:
      statusCode === 'paid' ||
      statusCode === 'delivered' ||
      statusCode === 'returned'
        ? total
        : 0,
    exchangeRate: 1,
    comment: row.notes?.trim() || '',
    items: mappedLines,
  };
}

export async function fetchOnlineOrders(): Promise<OnlineOrderRow[]> {
  const response = await fetch(
    `${gatewayApiBase()}/online-orders?page=1&limit=100`,
    {
      credentials: 'include',
    },
  );

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const payload = await response.json().catch(() => null);
  return toArray<BackendOrder>(payload).map(mapOrder);
}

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

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
}

export async function deliverOnlineOrderById(id: number): Promise<void> {
  await postAction(`${gatewayApiBase()}/online-orders/${id}/deliver`, {
    reason: 'Admin tomonidan yetkazilgan deb belgilandi',
  });
}

export async function cancelOnlineOrderById(id: number): Promise<void> {
  await postAction(`${gatewayApiBase()}/online-orders/public/${id}/cancel`, {
    reason: 'Admin tomonidan bekor qilindi',
  });
}

export async function archiveOnlineOrderById(id: number): Promise<void> {
  await postAction(`${gatewayApiBase()}/online-orders/${id}/archive`, {});
}
