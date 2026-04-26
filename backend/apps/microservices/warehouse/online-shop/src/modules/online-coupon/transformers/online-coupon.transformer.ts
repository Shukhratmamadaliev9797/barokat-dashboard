import type { OnlineCouponResponseDto } from '../dto/online-coupon-response.dto';
import type { OnlineCoupon } from '../entities/online-coupon.entity';

export function toOnlineCouponResponse(entity: OnlineCoupon): OnlineCouponResponseDto {
  const now = Date.now();
  const startsAtMs = entity.startsAt ? entity.startsAt.getTime() : null;
  const endsAtMs = entity.endsAt ? entity.endsAt.getTime() : null;
  const isActiveNow =
    (startsAtMs === null || startsAtMs <= now) &&
    (endsAtMs === null || endsAtMs >= now);

  return {
    id: entity.id,
    code: entity.code,
    normalizedCode: entity.normalizedCode,
    name: entity.name ?? null,
    discountType: entity.discountType,
    discountValue: Number(entity.discountValue),
    maxDiscountAmount:
      entity.maxDiscountAmount === null || entity.maxDiscountAmount === undefined
        ? null
        : Number(entity.maxDiscountAmount),
    minOrderAmount:
      entity.minOrderAmount === null || entity.minOrderAmount === undefined
        ? null
        : Number(entity.minOrderAmount),
    usageLimit: entity.usageLimit ?? null,
    perClientLimit: entity.perClientLimit ?? null,
    startsAt: entity.startsAt ? entity.startsAt.toISOString() : null,
    endsAt: entity.endsAt ? entity.endsAt.toISOString() : null,
    isActive: entity.isActive,
    isActiveNow,
    createdAt: entity.createdAt.toISOString(),
    updatedAt: entity.updatedAt.toISOString(),
  };
}
