import { Repository } from 'typeorm';
import {
  CancelOnlineOrderDto,
  ConfirmOnlineOrderPaymentDto,
  DeliverOnlineOrderDto,
  RejectOnlineOrderDto,
  RequestOnlineOrderPaymentDto,
} from '../dto/update-online-order-status.dto';
import { OnlineOrder } from '../entities/online-order.entity';
import { OnlineNotificationService } from '../../online-notification/services/online-notification.service';
import {
  ensureStatus,
  findOrderOrFail,
  joinNotes,
} from './online-order.service-order.helper';
import {
  consumeWarehouseStockOnPaid,
  reverseWarehouseStockOnPaidCancel,
} from './online-order.service-stock.helper';
import {
  postOnlineOrderCancelLedger,
  postOnlineOrderPaidLedger,
} from './online-order.service-financial.helper';

type Category =
  | 'order_created'
  | 'order_checked'
  | 'payment_pending'
  | 'order_sold'
  | 'order_delivered'
  | 'order_rejected'
  | 'order_cancelled';

async function pushOrderNotification(
  notificationService: OnlineNotificationService,
  order: OnlineOrder,
  input: { category: Category; title: string; message?: string },
): Promise<void> {
  if (!order.clientId) return;
  await notificationService.createOrderNotification({
    clientId: order.clientId,
    orderId: order.id,
    category: input.category,
    title: input.title,
    message: input.message,
    meta: { orderNumber: order.orderNumber, status: order.status },
  });
}

export async function markOrderChecked(
  orderRepo: Repository<OnlineOrder>,
  notificationService: OnlineNotificationService,
  id: number,
  actorUserId: string,
): Promise<void> {
  const order = await findOrderOrFail(orderRepo, id);
  ensureStatus(order, ['created'], 'mark checked');
  order.status = 'created';
  order.checkedByUserId = actorUserId;
  order.checkedAt = new Date();
  await orderRepo.save(order);
  await pushOrderNotification(notificationService, order, {
    category: 'order_checked',
    title: 'Buyurtma tekshirildi',
    message: `Buyurtmangiz (#${order.orderNumber}) tekshirildi. To'lovga o'tishingiz mumkin.`,
  });
}

export async function requestOrderPayment(
  orderRepo: Repository<OnlineOrder>,
  notificationService: OnlineNotificationService,
  id: number,
  dto: RequestOnlineOrderPaymentDto,
): Promise<void> {
  const order = await findOrderOrFail(orderRepo, id);
  ensureStatus(order, ['created'], 'request payment');
  order.status = 'created';
  if (dto.paymentProvider?.trim()) order.paymentProvider = dto.paymentProvider.trim();
  await orderRepo.save(order);
  await pushOrderNotification(notificationService, order, {
    category: 'payment_pending',
    title: "To'lov kutilmoqda",
    message: `Buyurtmangiz (#${order.orderNumber}) uchun to'lov bosqichi ochildi.`,
  });
}

export async function confirmOrderPayment(
  orderRepo: Repository<OnlineOrder>,
  notificationService: OnlineNotificationService,
  id: number,
  dto: ConfirmOnlineOrderPaymentDto,
): Promise<OnlineOrder> {
  const order = await orderRepo.manager.transaction(async (manager) => {
    const txOrderRepo = manager.getRepository(OnlineOrder);
    const txOrder = await findOrderOrFail(txOrderRepo, id);
    ensureStatus(txOrder, ['created'], 'confirm payment');
    txOrder.status = 'paid';
    txOrder.paidAt = new Date();
    if (dto.paymentProvider?.trim()) txOrder.paymentProvider = dto.paymentProvider.trim();
    if (dto.paymentReference?.trim()) txOrder.paymentReference = dto.paymentReference.trim();
    await consumeWarehouseStockOnPaid(manager, txOrder.id);
    await txOrderRepo.save(txOrder);
    await postOnlineOrderPaidLedger({
      manager,
      order: txOrder,
      paymentProvider: dto.paymentProvider,
    });
    return txOrder;
  });
  await pushOrderNotification(notificationService, order, {
    category: 'order_sold',
    title: "To'lov tasdiqlandi",
    message: `Buyurtmangiz (#${order.orderNumber}) bo'yicha to'lov tasdiqlandi.`,
  });
  return order;
}

export async function rejectOrder(
  orderRepo: Repository<OnlineOrder>,
  notificationService: OnlineNotificationService,
  id: number,
  dto: RejectOnlineOrderDto,
): Promise<void> {
  const order = await findOrderOrFail(orderRepo, id);
  ensureStatus(order, ['created'], 'reject');
  order.status = 'failed';
  order.rejectedAt = new Date();
  order.rejectionReason = dto.reason?.trim() || null;
  await orderRepo.save(order);
  await pushOrderNotification(notificationService, order, {
    category: 'order_rejected',
    title: 'Buyurtma rad etildi',
    message: order.rejectionReason
      ? `Buyurtmangiz (#${order.orderNumber}) rad etildi: ${order.rejectionReason}`
      : `Buyurtmangiz (#${order.orderNumber}) rad etildi.`,
  });
}

export async function cancelOrder(
  orderRepo: Repository<OnlineOrder>,
  notificationService: OnlineNotificationService,
  id: number,
  dto: CancelOnlineOrderDto,
): Promise<void> {
  const order = await orderRepo.manager.transaction(async (manager) => {
    const txOrderRepo = manager.getRepository(OnlineOrder);
    const txOrder = await findOrderOrFail(txOrderRepo, id);
    ensureStatus(txOrder, ['created', 'paid'], 'cancel');
    if (txOrder.status === 'paid') {
      await reverseWarehouseStockOnPaidCancel(manager, txOrder.id);
      await postOnlineOrderCancelLedger({
        manager,
        order: txOrder,
      });
    }
    txOrder.status = 'cancelled';
    if (dto.reason?.trim()) {
      txOrder.notes = joinNotes(txOrder.notes, `Cancelled: ${dto.reason.trim()}`);
    }
    await txOrderRepo.save(txOrder);
    return txOrder;
  });
  await pushOrderNotification(notificationService, order, {
    category: 'order_cancelled',
    title: 'Buyurtma bekor qilindi',
    message: `Buyurtmangiz (#${order.orderNumber}) bekor qilindi.`,
  });
}

export async function markOrderDelivered(
  orderRepo: Repository<OnlineOrder>,
  notificationService: OnlineNotificationService,
  id: number,
  dto: DeliverOnlineOrderDto,
): Promise<void> {
  const order = await findOrderOrFail(orderRepo, id);
  ensureStatus(order, ['paid'], 'mark delivered');
  order.status = 'delivered';
  if (dto.reason?.trim()) {
    order.notes = joinNotes(order.notes, `Delivered: ${dto.reason.trim()}`);
  }
  await orderRepo.save(order);
  await pushOrderNotification(notificationService, order, {
    category: 'order_delivered',
    title: 'Buyurtma yetkazildi',
    message: `Buyurtmangiz (#${order.orderNumber}) yetkazib berildi.`,
  });
}

export async function archiveOrder(
  orderRepo: Repository<OnlineOrder>,
  id: number,
  actorUserId = 'system',
): Promise<void> {
  const order = await findOrderOrFail(orderRepo, id);
  ensureStatus(order, ['failed', 'cancelled', 'returned'], 'archive');
  order.isActive = false;
  order.deletedAt = new Date();
  order.deletedBy = actorUserId;
  await orderRepo.save(order);
}
