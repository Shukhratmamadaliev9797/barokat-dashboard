import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Brackets, type Repository } from 'typeorm';
import type { OnlineOrderResponseDto } from '../dto/online-order-response.dto';
import { OnlineOrderLine } from '../entities/online-order-line.entity';
import {
  ONLINE_ORDER_STATUSES,
  type OnlineOrderStatus,
  OnlineOrder,
} from '../entities/online-order.entity';
import { toOnlineOrderResponse } from '../transformers/online-order.transformer';

export async function findOrdersByClient(
  orderRepo: Repository<OnlineOrder>,
  lineRepo: Repository<OnlineOrderLine>,
  clientId: number,
  identity?: { phone?: string; email?: string },
): Promise<OnlineOrderResponseDto[]> {
  const normalizedPhone = identity?.phone?.trim() || null;
  const normalizedEmail = identity?.email?.trim().toLowerCase() || null;

  const qb = orderRepo
    .createQueryBuilder('o')
    .where('o.isActive = :isActive', { isActive: true })
    .andWhere(
      new Brackets((b) => {
        b.where('o.clientId = :clientId', { clientId });
        if (normalizedPhone) {
          b.orWhere('o.phone = :phone', { phone: normalizedPhone });
        }
        if (normalizedEmail) {
          b.orWhere('LOWER(o.email) = :email', { email: normalizedEmail });
        }
      }),
    )
    .orderBy('o.createdAt', 'DESC')
    .addOrderBy('o.id', 'DESC');

  return mapOrders(lineRepo, await qb.getMany());
}

export async function findAllOrders(
  orderRepo: Repository<OnlineOrder>,
  lineRepo: Repository<OnlineOrderLine>,
  status?: OnlineOrderStatus,
): Promise<OnlineOrderResponseDto[]> {
  if (status && !ONLINE_ORDER_STATUSES.includes(status)) {
    throw new BadRequestException('Invalid status filter');
  }

  const where = status
    ? ({ isActive: true, status } as const)
    : ({ isActive: true } as const);

  const orders = await orderRepo.find({
    where,
    order: { createdAt: 'DESC', id: 'DESC' },
  });

  return mapOrders(lineRepo, orders);
}

export async function findOrderById(
  orderRepo: Repository<OnlineOrder>,
  lineRepo: Repository<OnlineOrderLine>,
  id: number,
): Promise<OnlineOrderResponseDto> {
  const order = await orderRepo.findOne({ where: { id, isActive: true } });
  if (!order) {
    throw new NotFoundException('Online order not found');
  }

  const lines = await lineRepo.find({
    where: { orderId: order.id, isActive: true },
    order: { id: 'ASC' },
  });

  return toOnlineOrderResponse(order, lines);
}

async function mapOrders(
  lineRepo: Repository<OnlineOrderLine>,
  orders: OnlineOrder[],
): Promise<OnlineOrderResponseDto[]> {
  if (orders.length === 0) {
    return [];
  }

  const orderIds = orders.map((item) => item.id);
  const lines = await lineRepo.find({
    where: orderIds.map((orderId) => ({ orderId, isActive: true })),
    order: { id: 'ASC' },
  });

  const linesByOrder = new Map<number, OnlineOrderLine[]>();
  for (const line of lines) {
    if (!linesByOrder.has(line.orderId)) {
      linesByOrder.set(line.orderId, []);
    }
    linesByOrder.get(line.orderId)?.push(line);
  }

  return orders.map((order) =>
    toOnlineOrderResponse(order, linesByOrder.get(order.id) ?? []),
  );
}
