import type { EntityManager, Repository } from 'typeorm';
import type { CreateOnlineOrderDto } from '../dto/create-online-order.dto';
import { OnlineOrderLine } from '../entities/online-order-line.entity';
import { OnlineOrder } from '../entities/online-order.entity';
import { OnlineNotificationService } from '../../online-notification/services/online-notification.service';
import {
  generateNextOrderNumber,
  groupOrderItems,
  type GroupedItem,
  normalizeCoordinate,
  resolveDeliveryMeta,
  toMoney,
} from './online-order.service-order.helper';

export type CreateOrderCouponSnapshot = {
  couponId: number;
  code: string;
  discountType: string;
  discountValue: number;
  discountAmount: number;
};

type CreateOrderWithLinesOptions = {
  coupon?: CreateOrderCouponSnapshot | null;
  groupedItems?: Map<number, GroupedItem>;
  afterCreate?: (manager: EntityManager, order: OnlineOrder) => Promise<void>;
};

export async function createOrderWithLines(
  orderRepo: Repository<OnlineOrder>,
  dto: CreateOnlineOrderDto,
  options: CreateOrderWithLinesOptions = {},
): Promise<OnlineOrder> {
  const grouped = options.groupedItems ?? groupOrderItems(dto);
  const delivery = resolveDeliveryMeta(dto);
  const subtotal = [...grouped.values()].reduce(
    (sum, item) => sum + item.quantity * item.finalUnitPrice,
    0,
  );
  const deliveryFee = Math.max(0, Number(dto.deliveryFee ?? 0));
  const totalBeforeCoupon = subtotal + deliveryFee;
  const couponDiscountAmount = Math.max(
    0,
    Math.min(subtotal, Number(options.coupon?.discountAmount ?? 0)),
  );
  const total = Math.max(0, totalBeforeCoupon - couponDiscountAmount);

  return orderRepo.manager.transaction(async (tx) => {
    const txOrderRepo = tx.getRepository(OnlineOrder);
    const txLineRepo = tx.getRepository(OnlineOrderLine);
    const orderNumber = await generateNextOrderNumber(txOrderRepo);

    const created = await txOrderRepo.save(
      txOrderRepo.create({
        orderNumber,
        clientId: dto.clientId ?? null,
        status: 'created',
        customerName: dto.customerName.trim(),
        phone: dto.phone?.trim() || null,
        email: dto.email?.trim() || null,
        region: dto.region.trim(),
        district: dto.district.trim(),
        addressLine: dto.addressLine.trim(),
        apartmentOrOffice: dto.apartmentOrOffice?.trim() || null,
        entrance: dto.entrance?.trim() || null,
        floor: dto.floor?.trim() || null,
        intercom: dto.intercom?.trim() || null,
        courierNote: dto.courierNote?.trim() || null,
        deliveryType: delivery.deliveryType,
        pickupPoint: delivery.pickupPoint,
        deliveryLat: normalizeCoordinate(dto.deliveryLat),
        deliveryLng: normalizeCoordinate(dto.deliveryLng),
        notes: dto.notes?.trim() || null,
        paymentProvider: dto.paymentProvider?.trim() || null,
        subtotal: toMoney(subtotal),
        deliveryFee: toMoney(deliveryFee),
        totalBeforeCoupon: toMoney(totalBeforeCoupon),
        couponDiscountAmount: toMoney(couponDiscountAmount),
        couponId: options.coupon?.couponId ?? null,
        couponCode: options.coupon?.code ?? null,
        couponDiscountType: options.coupon?.discountType ?? null,
        couponDiscountValue:
          options.coupon === undefined || options.coupon === null
            ? null
            : toMoney(options.coupon.discountValue),
        total: toMoney(total),
        currency: 'UZS',
      }),
    );

    const lines = [...grouped.entries()].map(([bookVariantId, value]) =>
      txLineRepo.create({
        orderId: created.id,
        bookVariantId,
        titleSnapshot: value.titleSnapshot ?? null,
        quantity: value.quantity,
        originalUnitPrice: toMoney(value.originalUnitPrice),
        finalUnitPrice: toMoney(value.finalUnitPrice),
        discountId: value.discountId,
        discountType: value.discountType,
        discountValue:
          value.discountValue === null || value.discountValue === undefined
            ? null
            : toMoney(value.discountValue),
        discountAmountPerUnit: toMoney(value.discountAmountPerUnit),
        lineDiscountTotal: toMoney(value.discountAmountPerUnit * value.quantity),
      }),
    );
    await txLineRepo.save(lines);

    if (options.afterCreate) {
      await options.afterCreate(tx, created);
    }

    return created;
  });
}

export async function notifyOrderCreated(
  notificationService: OnlineNotificationService,
  order: OnlineOrder,
): Promise<void> {
  if (!order.clientId) return;
  await notificationService.createOrderNotification({
    clientId: order.clientId,
    orderId: order.id,
    category: 'order_created',
    title: 'Buyurtma qabul qilindi',
    message: `Buyurtmangiz (#${order.orderNumber}) muvaffaqiyatli qabul qilindi.`,
    meta: { orderNumber: order.orderNumber, status: order.status },
  });
}
