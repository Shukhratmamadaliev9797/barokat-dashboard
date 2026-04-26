import type { OnlineOrderResponseDto } from '../dto/online-order-response.dto';
import type { OnlineOrderLine } from '../entities/online-order-line.entity';
import type { OnlineOrder } from '../entities/online-order.entity';

export function toOnlineOrderResponse(
  order: OnlineOrder,
  lines: OnlineOrderLine[],
): OnlineOrderResponseDto {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    clientId: order.clientId ?? null,
    status: order.status,
    customerName: order.customerName,
    phone: order.phone ?? null,
    email: order.email ?? null,
    region: order.region,
    district: order.district,
    addressLine: order.addressLine,
    apartmentOrOffice: order.apartmentOrOffice ?? null,
    entrance: order.entrance ?? null,
    floor: order.floor ?? null,
    intercom: order.intercom ?? null,
    courierNote: order.courierNote ?? null,
    deliveryType: order.deliveryType,
    pickupPoint: order.pickupPoint ?? null,
    deliveryLat: order.deliveryLat ?? null,
    deliveryLng: order.deliveryLng ?? null,
    notes: order.notes ?? null,
    subtotal: Number(order.subtotal ?? 0),
    deliveryFee: Number(order.deliveryFee ?? 0),
    total: Number(order.total ?? 0),
    totalBeforeCoupon: Number(order.totalBeforeCoupon ?? 0),
    couponDiscountAmount: Number(order.couponDiscountAmount ?? 0),
    couponId: order.couponId ?? null,
    couponCode: order.couponCode ?? null,
    couponDiscountType: order.couponDiscountType ?? null,
    couponDiscountValue:
      order.couponDiscountValue === null ||
      order.couponDiscountValue === undefined
        ? null
        : Number(order.couponDiscountValue),
    currency: order.currency,
    paymentProvider: order.paymentProvider ?? null,
    paymentReference: order.paymentReference ?? null,
    checkedAt: order.checkedAt ?? null,
    paidAt: order.paidAt ?? null,
    rejectedAt: order.rejectedAt ?? null,
    rejectionReason: order.rejectionReason ?? null,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    lines: lines.map((line) => ({
      id: line.id,
      orderId: line.orderId,
      bookVariantId: line.bookVariantId,
      titleSnapshot: line.titleSnapshot ?? null,
      quantity: line.quantity,
      originalUnitPrice: Number(line.originalUnitPrice ?? line.finalUnitPrice ?? 0),
      finalUnitPrice: Number(line.finalUnitPrice ?? 0),
      discountId: line.discountId ?? null,
      discountType: line.discountType ?? null,
      discountValue:
        line.discountValue === null || line.discountValue === undefined
          ? null
          : Number(line.discountValue),
      discountAmountPerUnit: Number(line.discountAmountPerUnit ?? 0),
      lineDiscountTotal: Number(line.lineDiscountTotal ?? 0),
    })),
  };
}
