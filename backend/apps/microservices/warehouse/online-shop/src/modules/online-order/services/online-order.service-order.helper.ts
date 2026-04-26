import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { CreateOnlineOrderDto } from '../dto/create-online-order.dto';
import { OnlineOrderRefundResponseDto } from '../dto/refund-online-order.dto';
import { OnlineOrder } from '../entities/online-order.entity';
import { OnlineOrderRefund } from '../entities/online-order-refund.entity';
import { type OnlineDiscountType } from '../../online-discount/entities/online-discount.entity';

export type GroupedItem = {
  quantity: number;
  originalUnitPrice: number;
  finalUnitPrice: number;
  discountId: number | null;
  discountType: OnlineDiscountType | null;
  discountValue: number | null;
  discountAmountPerUnit: number;
  titleSnapshot?: string;
};

export function groupOrderItems(dto: CreateOnlineOrderDto): Map<number, GroupedItem> {
  const grouped = new Map<number, GroupedItem>();
  for (const item of dto.items ?? []) {
    const variantId = Number(item.bookVariantId);
    const quantity = Number(item.quantity);
    const finalUnitPriceRaw = Number(item.finalUnitPrice);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    if (!Number.isInteger(quantity) || quantity <= 0) continue;
    if (!Number.isFinite(finalUnitPriceRaw) || finalUnitPriceRaw <= 0) continue;

    const finalUnitPrice = normalizeMoneyNumber(finalUnitPriceRaw);
    const originalInput =
      item.originalUnitPrice === undefined || item.originalUnitPrice === null
        ? finalUnitPrice
        : Number(item.originalUnitPrice);
    const originalUnitPrice = Number.isFinite(originalInput) && originalInput > 0
      ? normalizeMoneyNumber(Math.max(finalUnitPrice, originalInput))
      : finalUnitPrice;
    const discountAmountInput =
      item.discountAmountPerUnit === undefined || item.discountAmountPerUnit === null
        ? originalUnitPrice - finalUnitPrice
        : Number(item.discountAmountPerUnit);
    const discountAmountPerUnit = Number.isFinite(discountAmountInput)
      ? normalizeMoneyNumber(Math.max(0, discountAmountInput))
      : normalizeMoneyNumber(Math.max(0, originalUnitPrice - finalUnitPrice));
    const discountId =
      item.discountId !== undefined &&
      item.discountId !== null &&
      Number.isInteger(Number(item.discountId)) &&
      Number(item.discountId) > 0
        ? Number(item.discountId)
        : null;
    const discountType =
      item.discountType === 'percent' ||
      item.discountType === 'fixed_amount' ||
      item.discountType === 'fixed_price'
        ? item.discountType
        : null;
    const discountValueRaw =
      item.discountValue === undefined || item.discountValue === null
        ? null
        : Number(item.discountValue);
    const discountValue =
      discountValueRaw !== null &&
      Number.isFinite(discountValueRaw) &&
      discountValueRaw >= 0
        ? normalizeMoneyNumber(discountValueRaw)
        : null;

    const previous = grouped.get(variantId);
    if (previous) {
      const hasSnapshotMismatch =
        previous.finalUnitPrice !== finalUnitPrice ||
        previous.originalUnitPrice !== originalUnitPrice ||
        previous.discountAmountPerUnit !== discountAmountPerUnit ||
        previous.discountId !== discountId ||
        previous.discountType !== discountType ||
        previous.discountValue !== discountValue;

      if (hasSnapshotMismatch) {
        throw new BadRequestException(
          `Line pricing snapshot mismatch for variant ${variantId}`,
        );
      }
      previous.quantity += quantity;
    } else {
      grouped.set(variantId, {
        quantity,
        originalUnitPrice,
        finalUnitPrice,
        discountId,
        discountType,
        discountValue,
        discountAmountPerUnit,
        titleSnapshot: item.titleSnapshot?.trim() || undefined,
      });
    }
  }
  if (grouped.size === 0) {
    throw new BadRequestException('At least one valid line item is required');
  }
  return grouped;
}

export function resolveDeliveryMeta(dto: CreateOnlineOrderDto): {
  deliveryType: 'home' | 'pickup';
  pickupPoint: string | null;
  deliveryLat: number | null;
  deliveryLng: number | null;
} {
  const deliveryType = dto.deliveryType ?? 'home';
  const pickupPoint =
    deliveryType === 'pickup' ? dto.pickupPoint?.trim() || null : null;
  if (deliveryType === 'pickup' && !pickupPoint) {
    throw new BadRequestException(
      'pickupPoint is required when deliveryType is pickup',
    );
  }
  return {
    deliveryType,
    pickupPoint,
    deliveryLat: normalizeCoordinate(dto.deliveryLat),
    deliveryLng: normalizeCoordinate(dto.deliveryLng),
  };
}

export function ensureStatus(
  order: OnlineOrder,
  statuses: string[],
  action: string,
): void {
  if (!statuses.includes(order.status)) {
    throw new BadRequestException(`Cannot ${action} in status '${order.status}'`);
  }
}

export async function findOrderOrFail(
  orderRepo: Repository<OnlineOrder>,
  id: number,
): Promise<OnlineOrder> {
  const order = await orderRepo.findOne({ where: { id, isActive: true } });
  if (!order) throw new NotFoundException('Online order not found');
  return order;
}

export async function generateNextOrderNumber(
  repo: Repository<OnlineOrder>,
): Promise<string> {
  const year = new Date().getFullYear();
  const countThisYear = await repo
    .createQueryBuilder('o')
    .where('EXTRACT(YEAR FROM o."createdAt") = :year', { year })
    .getCount();
  const next = String(countThisYear + 1).padStart(4, '0');
  return `ON-${year}-${next}`;
}

export function ensurePublicIdentityMatch(
  order: OnlineOrder,
  identity: { clientId?: number; phone?: string; email?: string },
): void {
  const identityClientId =
    identity.clientId !== undefined && identity.clientId !== null
      ? Number(identity.clientId)
      : null;
  const identityPhone = identity.phone?.trim() || null;
  const identityEmail = identity.email?.trim().toLowerCase() || null;
  if (identityClientId === null && !identityPhone && !identityEmail) {
    throw new BadRequestException('clientId, phone or email is required');
  }

  const matchesClientId =
    identityClientId !== null &&
    Number.isInteger(identityClientId) &&
    order.clientId !== null &&
    Number(order.clientId) === identityClientId;
  const matchesPhone = Boolean(identityPhone && order.phone?.trim() === identityPhone);
  const matchesEmail = Boolean(
    identityEmail && order.email?.trim().toLowerCase() === identityEmail,
  );
  if (!matchesClientId && !matchesPhone && !matchesEmail) {
    throw new BadRequestException('Order does not belong to provided identity');
  }
}

export function resolveRefundAmount(order: OnlineOrder, requested?: number): number {
  const orderTotal = Number(order.total ?? 0);
  if (!Number.isFinite(orderTotal) || orderTotal <= 0) {
    throw new BadRequestException('Order total must be greater than 0 for refund');
  }
  const amount = requested === undefined ? orderTotal : Number(requested);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new BadRequestException('Refund amount must be greater than 0');
  }
  if (amount > orderTotal) {
    throw new BadRequestException('Refund amount cannot exceed order total');
  }
  return amount;
}

export function toRefundResponse(
  refund: OnlineOrderRefund,
): OnlineOrderRefundResponseDto {
  return {
    id: refund.id,
    orderId: refund.orderId,
    amount: Number(refund.amount ?? 0),
    status: refund.status,
    provider: refund.provider ?? null,
    paymentReference: refund.paymentReference ?? null,
    providerRefundReference: refund.providerRefundReference ?? null,
    reason: refund.reason ?? null,
    processedAt: refund.processedAt ?? null,
    failedAt: refund.failedAt ?? null,
    failureReason: refund.failureReason ?? null,
    createdAt: refund.createdAt,
  };
}

export function joinNotes(current: string | null | undefined, next: string): string {
  const normalized = next.trim();
  if (!normalized) return current?.trim() || '';
  if (!current?.trim()) return normalized;
  return `${current.trim()}\n${normalized}`;
}

export function toMoney(value: number): string {
  return (Math.round(value * 100) / 100).toFixed(2);
}

export function normalizeCoordinate(value: unknown): number | null {
  if (value === undefined || value === null) return null;
  const num = Number(value);
  if (!Number.isFinite(num)) return null;
  return Math.round(num * 1_000_000) / 1_000_000;
}

function normalizeMoneyNumber(value: number): number {
  return Math.round(value * 100) / 100;
}
