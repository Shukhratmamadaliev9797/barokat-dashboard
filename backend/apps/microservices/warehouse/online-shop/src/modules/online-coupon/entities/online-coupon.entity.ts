import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const ONLINE_COUPON_DISCOUNT_TYPES = ['percent', 'fixed_amount'] as const;
export type OnlineCouponDiscountType =
  (typeof ONLINE_COUPON_DISCOUNT_TYPES)[number];

@Entity({ name: 'online_coupon' })
@Index('ux_online_coupon_normalized_code', ['normalizedCode'], { unique: true })
@Index('ix_online_coupon_active_window', [
  'isActive',
  'startsAt',
  'endsAt',
  'createdAt',
])
export class OnlineCoupon extends Extender {
  @Column({ name: 'code', type: 'varchar', length: 64 })
  code: string;

  @Column({ name: 'normalized_code', type: 'varchar', length: 64 })
  normalizedCode: string;

  @Column({ name: 'name', type: 'varchar', length: 255, nullable: true })
  name?: string | null;

  @Column({
    name: 'discount_type',
    type: 'enum',
    enum: ONLINE_COUPON_DISCOUNT_TYPES,
  })
  discountType: OnlineCouponDiscountType;

  @Column({ name: 'discount_value', type: 'numeric', precision: 12, scale: 2 })
  discountValue: string;

  @Column({
    name: 'max_discount_amount',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  maxDiscountAmount?: string | null;

  @Column({
    name: 'min_order_amount',
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
  })
  minOrderAmount?: string | null;

  @Column({ name: 'usage_limit', type: 'integer', nullable: true })
  usageLimit?: number | null;

  @Column({ name: 'per_client_limit', type: 'integer', nullable: true })
  perClientLimit?: number | null;

  @Column({ name: 'starts_at', type: 'timestamptz', nullable: true })
  startsAt?: Date | null;

  @Column({ name: 'ends_at', type: 'timestamptz', nullable: true })
  endsAt?: Date | null;
}
