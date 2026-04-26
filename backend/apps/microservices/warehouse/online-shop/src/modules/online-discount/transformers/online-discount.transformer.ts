import type { OnlineDiscountResponseDto } from '../dto/online-discount-response.dto';
import type { OnlineDiscount } from '../entities/online-discount.entity';

export function toOnlineDiscountResponse(
  entity: OnlineDiscount,
  bookVariantIds: number[] = [],
): OnlineDiscountResponseDto {
  const now = Date.now();
  const startsAtMs = entity.startsAt ? entity.startsAt.getTime() : null;
  const endsAtMs = entity.endsAt ? entity.endsAt.getTime() : null;
  const isActiveNow =
    (startsAtMs === null || startsAtMs <= now) &&
    (endsAtMs === null || endsAtMs >= now);

  const normalizedVariantIds = [...new Set(bookVariantIds)]
    .map((value) => Number(value))
    .filter((value) => Number.isInteger(value) && value > 0);
  return {
    id: entity.id,
    bookVariantIds: normalizedVariantIds,
    bookVariantId: normalizedVariantIds[0] ?? null,
    name: entity.name ?? null,
    discountType: entity.discountType,
    discountValue: Number(entity.discountValue),
    startsAt: entity.startsAt ? entity.startsAt.toISOString() : null,
    endsAt: entity.endsAt ? entity.endsAt.toISOString() : null,
    isActive: entity.isActive,
    isActiveNow,
    createdAt: entity.createdAt.toISOString(),
    updatedAt: entity.updatedAt.toISOString(),
  };
}
