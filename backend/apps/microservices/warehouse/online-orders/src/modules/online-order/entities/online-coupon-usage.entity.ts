import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const ONLINE_COUPON_USAGE_STATUSES = ['applied', 'released'] as const;
export type OnlineCouponUsageStatus = (typeof ONLINE_COUPON_USAGE_STATUSES)[number];

@Entity({ name: 'online_coupon_usage' })
@Index('ix_online_coupon_usage_coupon_status_created', [
  'couponId',
  'status',
  'createdAt',
])
@Index('ix_online_coupon_usage_coupon_client_status', [
  'couponId',
  'clientId',
  'status',
])
@Index('ix_online_coupon_usage_coupon_phone_status', [
  'couponId',
  'customerPhone',
  'status',
])
@Index('ix_online_coupon_usage_coupon_email_status', [
  'couponId',
  'customerEmail',
  'status',
])
@Index('ux_online_coupon_usage_order_active', ['orderId'], {
  unique: true,
  where: '"order_id" IS NOT NULL AND "isActive" = true',
})
export class OnlineCouponUsage extends Extender {
  @Column({ name: 'coupon_id', type: 'integer' })
  couponId: number;

  @Column({ name: 'order_id', type: 'integer', nullable: true })
  orderId?: number | null;

  @Column({ name: 'client_id', type: 'integer', nullable: true })
  clientId?: number | null;

  @Column({ name: 'customer_phone', type: 'varchar', length: 50, nullable: true })
  customerPhone?: string | null;

  @Column({ name: 'customer_email', type: 'varchar', length: 255, nullable: true })
  customerEmail?: string | null;

  @Column({ name: 'code_snapshot', type: 'varchar', length: 64 })
  codeSnapshot: string;

  @Column({ name: 'discount_amount', type: 'numeric', precision: 12, scale: 2 })
  discountAmount: string;

  @Column({
    name: 'subtotal_snapshot',
    type: 'numeric',
    precision: 14,
    scale: 2,
  })
  subtotalSnapshot: string;

  @Column({ name: 'total_snapshot', type: 'numeric', precision: 14, scale: 2 })
  totalSnapshot: string;

  @Column({
    name: 'status',
    type: 'enum',
    enum: ONLINE_COUPON_USAGE_STATUSES,
    default: 'applied',
  })
  status: OnlineCouponUsageStatus;

  @Column({ name: 'released_reason', type: 'varchar', length: 255, nullable: true })
  releasedReason?: string | null;

  @Column({ name: 'released_at', type: 'timestamptz', nullable: true })
  releasedAt?: Date | null;
}
