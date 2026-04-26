import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';
import type {
  OnlineOrderRefundContext,
  RefundStatus,
} from '../types/online-order-details.types';
import type { BackendOrder, BackendRefund } from './online-order-details.api.types';

export function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function toNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const normalized = value.trim().replace(',', '.').replace(/[^\d.-]/g, '');
    if (!normalized) return 0;
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function parseOptionalCoordinate(value: unknown): number | undefined {
  if (value === null || value === undefined) return undefined;
  if (typeof value === 'string' && value.trim() === '') return undefined;
  const parsed = toNumber(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function normalizeOrderComment(input?: string | null): string {
  const text = input?.trim();
  if (!text) return '';
  return text
    .replace(/\bDelivered:\s*/gi, 'Yetkazildi: ')
    .replace(/\bCancelled:\s*/gi, 'Bekor qilindi: ');
}

export function toObject<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = (payload as { data?: unknown }).data;
  if (data && typeof data === 'object' && !Array.isArray(data)) return data as T;
  return payload as T;
}

export function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }
  return [];
}

function mapRefundStatus(value: unknown): RefundStatus {
  if (value === 'processing') return 'requested';
  if (value === 'succeeded') return 'approved';
  if (value === 'failed') return 'cancelled';
  if (value === 'received') return 'received';
  if (value === 'paid') return 'paid';
  if (value === 'approved') return 'approved';
  if (value === 'cancelled') return 'cancelled';
  return 'requested';
}

function mapBackendStatusToTab(status?: string): OnlineOrderRow['status'] {
  if (status === 'returned') return 'qaytarilgan';
  if (status === 'delivered') return 'yetkazildi';
  if (status === 'failed' || status === 'rejected') return 'muvaffaqiyatsiz';
  if (status === 'cancelled') return 'bekor-qilingan';
  if (status === 'paid' || status === 'sold') return 'sotilgan';
  if (
    status === 'submitted' ||
    status === 'created' ||
    status === 'payment_pending' ||
    status === 'checked'
  ) {
    return 'yangi';
  }
  return 'sotilgan';
}

export function mapOrder(row: BackendOrder): OnlineOrderRow {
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
  const rowUnknown = row as Record<string, unknown>;

  const lat = parseOptionalCoordinate(
    row.deliveryLat ??
      row.delivery_lat ??
      rowUnknown.lat ??
      rowUnknown.latitude ??
      rowUnknown.deliveryLatitude ??
      null,
  );

  const lng = parseOptionalCoordinate(
    row.deliveryLng ??
      row.delivery_lng ??
      rowUnknown.lng ??
      rowUnknown.longitude ??
      rowUnknown.deliveryLongitude ??
      null,
  );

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
      productName: line.titleSnapshot?.trim() || `Variant #${line.bookVariantId ?? '-'}`,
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
    documentNumber: row.orderNumber?.trim() || String(row.id),
    createdAt: row.createdAt || new Date().toISOString(),
    customer: row.customerName?.trim() || '-',
    phone: row.phone?.trim() || '-',
    email: row.email?.trim() || '-',
    address: row.addressLine?.trim() || '-',
    region: row.region?.trim() || '',
    district: row.district?.trim() || '',
    deliveryType: row.deliveryType === 'pickup' ? 'pickup' : 'home',
    pickupPoint: row.pickupPoint?.trim() || '',
    deliveryLat: lat,
    deliveryLng: lng,
    apartmentOrOffice:
      row.apartmentOrOffice?.trim() ||
      String(rowUnknown.apartment_office ?? '').trim(),
    entrance: row.entrance?.trim() || '',
    floor: row.floor?.trim() || '',
    intercom: row.intercom?.trim() || '',
    courierNote:
      row.courierNote?.trim() ||
      String(rowUnknown.courier_note ?? '').trim(),
    status: mapBackendStatusToTab(row.status),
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
      row.status === 'paid' ||
      row.status === 'sold' ||
      row.status === 'delivered' ||
      row.status === 'returned'
        ? total
        : 0,
    exchangeRate: 1,
    comment: normalizeOrderComment(row.notes),
    items: mappedLines,
  };
}

export function mapRefund(
  refunds: BackendRefund[],
  refundId: number,
): OnlineOrderRefundContext | null {
  const target = refunds.find((item) => Number(item.id) === refundId);
  if (!target) return null;

  return {
    refundId,
    status: mapRefundStatus(target.status),
    reason: target.reason?.trim() || '',
    amount: Math.max(0, toNumber(target.amount)),
  };
}
