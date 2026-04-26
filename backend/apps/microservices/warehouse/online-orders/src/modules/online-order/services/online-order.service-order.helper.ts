import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { CreateOnlineOrderDto } from '../dto/create-online-order.dto';
import { OnlineOrder } from '../entities/online-order.entity';

type GroupedItem = {
  quantity: number;
  originalUnitPrice: number;
  finalUnitPrice: number;
  discountId: number | null;
  discountType: 'percent' | 'fixed_amount' | 'fixed_price' | null;
  discountValue: number | null;
  discountAmountPerUnit: number;
  titleSnapshot?: string;
};

export function groupOrderItems(
  dto: CreateOnlineOrderDto,
): Map<number, GroupedItem> {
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
    const originalUnitPrice =
      Number.isFinite(originalInput) && originalInput > 0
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
} {
  const deliveryType = dto.deliveryType ?? 'home';
  const pickupPoint =
    deliveryType === 'pickup' ? dto.pickupPoint?.trim() || null : null;
  if (deliveryType === 'pickup' && !pickupPoint) {
    throw new BadRequestException(
      'pickupPoint is required when deliveryType is pickup',
    );
  }
  return { deliveryType, pickupPoint };
}

export function toMoney(value: number): string {
  return (Math.round(value * 100) / 100).toFixed(2);
}

export function ensureStatus(
  order: OnlineOrder,
  allowedStatuses: string[],
  action: string,
): void {
  if (!allowedStatuses.includes(order.status)) {
    throw new BadRequestException(
      `Cannot ${action} in status '${order.status}'`,
    );
  }
}

export async function findOrderOrFail(
  orderRepo: Repository<OnlineOrder>,
  id: number,
): Promise<OnlineOrder> {
  const order = await orderRepo.findOne({
    where: { id, isActive: true },
  });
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

function normalizeMoneyNumber(value: number): number {
  return Math.round(value * 100) / 100;
}
