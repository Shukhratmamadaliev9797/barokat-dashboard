import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import {
  OnlineOrderRefundResponseDto,
  PublicOnlineOrderRefundIdentityDto,
  ProcessOnlineOrderRefundDto,
  RequestOnlineOrderRefundDto,
  RequestPublicOnlineOrderRefundDto,
} from '../dto/refund-online-order.dto';
import { OnlineOrder } from '../entities/online-order.entity';
import {
  OnlineOrderRefund,
  type OnlineOrderRefundStatus,
} from '../entities/online-order-refund.entity';
import { OnlineNotificationService } from '../../online-notification/services/online-notification.service';
import {
  ensurePublicIdentityMatch,
  ensureStatus,
  findOrderOrFail,
  joinNotes,
  resolveRefundAmount,
  toMoney,
  toRefundResponse,
} from './online-order.service-order.helper';
import { postOnlineOrderRefundLedger } from './online-order.service-financial.helper';
import { reverseWarehouseStockOnRefundReceived } from './online-order.service-stock.helper';

async function ensureNoPreviousRefund(
  refundRepo: Repository<OnlineOrderRefund>,
  orderId: number,
): Promise<void> {
  const existingRefund = await refundRepo.findOne({
    where: { orderId, isActive: true },
    order: { id: 'DESC' },
  });
  if (existingRefund) {
    throw new BadRequestException(
      'Refund request already exists for this order',
    );
  }
}

function resolveTargetStatus(
  current: OnlineOrderRefundStatus,
  dto: ProcessOnlineOrderRefundDto,
): OnlineOrderRefundStatus {
  if (dto.targetStatus) return dto.targetStatus;
  if (dto.simulateFailure) return 'cancelled';
  if (current === 'requested') return 'approved';
  if (current === 'approved') return 'received';
  if (current === 'received') return 'paid';
  return current;
}

function ensureRefundTransition(
  current: OnlineOrderRefundStatus,
  target: OnlineOrderRefundStatus,
): void {
  if (target === current) return;

  if (target === 'approved' && current !== 'requested') {
    throw new BadRequestException(`Refund '${current}' -> '${target}' mumkin emas`);
  }
  if (target === 'received' && current !== 'approved') {
    throw new BadRequestException(`Refund '${current}' -> '${target}' mumkin emas`);
  }
  if (target === 'paid' && current !== 'received') {
    throw new BadRequestException(`Refund '${current}' -> '${target}' mumkin emas`);
  }
  if (target === 'cancelled' && current !== 'requested') {
    throw new BadRequestException(`Refund '${current}' -> '${target}' mumkin emas`);
  }
  if (target === 'requested') {
    throw new BadRequestException(`Refund '${current}' -> '${target}' mumkin emas`);
  }
}

async function pushRefundNotification(
  notificationService: OnlineNotificationService,
  order: OnlineOrder,
): Promise<void> {
  if (!order.clientId) return;
  await notificationService.createOrderNotification({
    clientId: order.clientId,
    orderId: order.id,
    category: 'order_cancelled',
    title: 'Buyurtma qaytarildi',
    message: `Buyurtmangiz (#${order.orderNumber}) uchun refund yakunlandi.`,
    meta: { orderNumber: order.orderNumber, status: order.status },
  });
}

export async function requestRefundPublic(
  orderRepo: Repository<OnlineOrder>,
  refundRepo: Repository<OnlineOrderRefund>,
  id: number,
  dto: RequestPublicOnlineOrderRefundDto,
): Promise<OnlineOrderRefundResponseDto> {
  const order = await findOrderOrFail(orderRepo, id);
  ensurePublicIdentityMatch(order, {
    clientId: dto.clientId,
    phone: dto.phone,
    email: dto.email,
  });
  return requestRefund(orderRepo, refundRepo, id, dto);
}

export async function requestRefund(
  orderRepo: Repository<OnlineOrder>,
  refundRepo: Repository<OnlineOrderRefund>,
  id: number,
  dto: RequestOnlineOrderRefundDto,
): Promise<OnlineOrderRefundResponseDto> {
  const order = await findOrderOrFail(orderRepo, id);
  ensureStatus(order, ['paid', 'delivered'], 'request refund');
  const amount = resolveRefundAmount(order, dto.amount);
  await ensureNoPreviousRefund(refundRepo, order.id);
  const refund = await refundRepo.save(
    refundRepo.create({
      orderId: order.id,
      amount: toMoney(amount),
      status: 'requested',
      provider: order.paymentProvider ?? null,
      paymentReference: order.paymentReference ?? null,
      reason: dto.reason?.trim() || null,
    }),
  );
  return toRefundResponse(refund);
}

export async function processRefund(
  orderRepo: Repository<OnlineOrder>,
  refundRepo: Repository<OnlineOrderRefund>,
  notificationService: OnlineNotificationService,
  id: number,
  refundId: number,
  dto: ProcessOnlineOrderRefundDto,
): Promise<OnlineOrderRefundResponseDto> {
  return orderRepo.manager.transaction(async (tx) => {
    const order = await tx
      .getRepository(OnlineOrder)
      .findOne({ where: { id, isActive: true } });
    if (!order) throw new NotFoundException('Online order not found');
    ensureStatus(order, ['paid', 'delivered', 'returned'], 'process refund');

    const trxRefundRepo = tx.getRepository(OnlineOrderRefund);
    const refund = await trxRefundRepo.findOne({
      where: { id: refundId, orderId: id, isActive: true },
    });
    if (!refund) throw new NotFoundException('Online refund not found');
    const currentStatus = refund.status;
    const targetStatus = resolveTargetStatus(currentStatus, dto);
    ensureRefundTransition(currentStatus, targetStatus);

    refund.provider =
      dto.provider?.trim() ||
      refund.provider ||
      order.paymentProvider ||
      'manual';
    if (targetStatus === 'cancelled') {
      refund.status = 'cancelled';
      refund.failedAt = new Date();
      refund.failureReason = 'Provider rejected refund request';
      await trxRefundRepo.save(refund);
      return toRefundResponse(refund);
    }

    if (targetStatus === 'approved') {
      refund.status = targetStatus;
      await trxRefundRepo.save(refund);
      return toRefundResponse(refund);
    }

    if (targetStatus === 'received') {
      await reverseWarehouseStockOnRefundReceived(tx, Number(order.id));
      refund.status = 'received';
      await trxRefundRepo.save(refund);
      order.status = 'returned';
      order.notes = joinNotes(
        order.notes,
        `Refund received: goods returned (${refund.amount})`,
      );
      await tx.getRepository(OnlineOrder).save(order);
      return toRefundResponse(refund);
    }

    refund.status = 'paid';
    refund.processedAt = new Date();
    refund.providerRefundReference =
      refund.providerRefundReference ||
      `RFD-${new Date().getFullYear()}-${String(refund.id).padStart(6, '0')}`;
    await trxRefundRepo.save(refund);
    await postOnlineOrderRefundLedger({
      manager: tx,
      order,
      refundId: refund.id,
      amount: Number(refund.amount ?? 0),
    });

    order.status = 'returned';
    order.notes = joinNotes(
      order.notes,
      `Refund paid: ${refund.amount} (${refund.provider ?? 'manual'})`,
    );
    await tx.getRepository(OnlineOrder).save(order);
    await pushRefundNotification(notificationService, order);
    return toRefundResponse(refund);
  });
}

export async function listRefunds(
  orderRepo: Repository<OnlineOrder>,
  refundRepo: Repository<OnlineOrderRefund>,
  id: number,
): Promise<OnlineOrderRefundResponseDto[]> {
  await findOrderOrFail(orderRepo, id);
  const refunds = await refundRepo.find({
    where: { orderId: id, isActive: true },
    order: { createdAt: 'DESC', id: 'DESC' },
  });
  return refunds.map((item) => toRefundResponse(item));
}

export async function listRefundsPublic(
  orderRepo: Repository<OnlineOrder>,
  refundRepo: Repository<OnlineOrderRefund>,
  id: number,
  identity: PublicOnlineOrderRefundIdentityDto,
): Promise<OnlineOrderRefundResponseDto[]> {
  const order = await findOrderOrFail(orderRepo, id);
  ensurePublicIdentityMatch(order, {
    clientId: identity.clientId,
    phone: identity.phone,
    email: identity.email,
  });

  return listRefunds(orderRepo, refundRepo, id);
}
