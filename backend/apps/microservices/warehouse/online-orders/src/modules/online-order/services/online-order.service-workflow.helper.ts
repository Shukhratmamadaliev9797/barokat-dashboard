import { Repository } from 'typeorm';
import {
  CancelOnlineOrderDto,
  ConfirmOnlineOrderPaymentDto,
  DeliverOnlineOrderDto,
  RejectOnlineOrderDto,
  RequestOnlineOrderPaymentDto,
} from '../dto/update-online-order-status.dto';
import { OnlineOrder } from '../entities/online-order.entity';
import {
  ensureStatus,
  findOrderOrFail,
} from './online-order.service-order.helper';
import {
  consumeWarehouseStockOnPaid,
  reverseWarehouseStockOnPaidCancel,
} from './online-order.service-stock.helper';
import {
  postOnlineOrderCancelLedger,
  postOnlineOrderPaidLedger,
} from './online-order.service-financial.helper';

export async function markOrderChecked(
  orderRepo: Repository<OnlineOrder>,
  id: number,
  actorUserId: string,
): Promise<void> {
  const order = await findOrderOrFail(orderRepo, id);
  ensureStatus(order, ['created', 'submitted'], 'mark checked');
  order.status = 'created';
  order.checkedByUserId = actorUserId;
  order.checkedAt = new Date();
  await orderRepo.save(order);
}

export async function requestOrderPayment(
  orderRepo: Repository<OnlineOrder>,
  id: number,
  dto: RequestOnlineOrderPaymentDto,
): Promise<void> {
  const order = await findOrderOrFail(orderRepo, id);
  ensureStatus(
    order,
    ['created', 'submitted', 'checked', 'payment_pending'],
    'request payment',
  );
  order.status = 'created';
  if (dto.paymentProvider?.trim()) {
    order.paymentProvider = dto.paymentProvider.trim();
  }
  await orderRepo.save(order);
}

export async function confirmOrderPayment(
  orderRepo: Repository<OnlineOrder>,
  id: number,
  dto: ConfirmOnlineOrderPaymentDto,
): Promise<void> {
  await orderRepo.manager.transaction(async (manager) => {
    const txOrderRepo = manager.getRepository(OnlineOrder);
    const order = await findOrderOrFail(txOrderRepo, id);
    ensureStatus(
      order,
      ['created', 'submitted', 'checked', 'payment_pending'],
      'confirm payment',
    );
    order.status = 'paid';
    order.paidAt = new Date();
    if (dto.paymentProvider?.trim()) {
      order.paymentProvider = dto.paymentProvider.trim();
    }
    if (dto.paymentReference?.trim()) {
      order.paymentReference = dto.paymentReference.trim();
    }
    await consumeWarehouseStockOnPaid(manager, order.id);
    await txOrderRepo.save(order);
    await postOnlineOrderPaidLedger({
      manager,
      order,
      paymentProvider: dto.paymentProvider,
    });
  });
}

export async function rejectOrder(
  orderRepo: Repository<OnlineOrder>,
  id: number,
  dto: RejectOnlineOrderDto,
): Promise<void> {
  const order = await findOrderOrFail(orderRepo, id);
  ensureStatus(
    order,
    ['created', 'submitted', 'checked', 'payment_pending'],
    'reject',
  );
  order.status = 'failed';
  order.rejectedAt = new Date();
  order.rejectionReason = dto.reason?.trim() || null;
  await orderRepo.save(order);
}

export async function cancelOrder(
  orderRepo: Repository<OnlineOrder>,
  id: number,
  dto: CancelOnlineOrderDto,
): Promise<void> {
  await orderRepo.manager.transaction(async (manager) => {
    const txOrderRepo = manager.getRepository(OnlineOrder);
    const order = await findOrderOrFail(txOrderRepo, id);
    ensureStatus(
      order,
      ['created', 'submitted', 'checked', 'payment_pending', 'paid'],
      'cancel',
    );
    if (order.status === 'paid') {
      await reverseWarehouseStockOnPaidCancel(manager, order.id);
      await postOnlineOrderCancelLedger({
        manager,
        order,
      });
    }
    order.status = 'cancelled';
    if (dto.reason?.trim()) {
      order.notes = order.notes
        ? `${order.notes}\nCancelled: ${dto.reason.trim()}`
        : dto.reason.trim();
    }
    await txOrderRepo.save(order);
  });
}

export async function markOrderDelivered(
  orderRepo: Repository<OnlineOrder>,
  id: number,
  dto: DeliverOnlineOrderDto,
): Promise<void> {
  const order = await findOrderOrFail(orderRepo, id);
  ensureStatus(order, ['paid'], 'mark delivered');
  order.status = 'delivered';
  if (dto.reason?.trim()) {
    order.notes = order.notes
      ? `${order.notes}\nDelivered: ${dto.reason.trim()}`
      : `Delivered: ${dto.reason.trim()}`;
  }
  await orderRepo.save(order);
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
