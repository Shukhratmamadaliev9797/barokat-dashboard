import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const ONLINE_ORDER_REFUND_STATUSES = [
  'requested',
  'approved',
  'received',
  'paid',
  'cancelled',
] as const;

export type OnlineOrderRefundStatus =
  (typeof ONLINE_ORDER_REFUND_STATUSES)[number];

@Entity({ name: 'online_order_refund' })
@Index('ix_online_order_refund_order', ['orderId'])
@Index('ix_online_order_refund_status_created', ['status', 'createdAt'])
export class OnlineOrderRefund extends Extender {
  @Column({ name: 'order_id', type: 'integer' })
  orderId: number;

  @Column({ type: 'numeric', precision: 14, scale: 2 })
  amount: string;

  @Column({ type: 'varchar', length: 30, default: 'requested' })
  status: OnlineOrderRefundStatus;

  @Column({ type: 'varchar', length: 100, nullable: true })
  provider?: string | null;

  @Column({
    name: 'payment_reference',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  paymentReference?: string | null;

  @Column({
    name: 'provider_refund_reference',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  providerRefundReference?: string | null;

  @Column({ type: 'text', nullable: true })
  reason?: string | null;

  @Column({ name: 'processed_at', type: 'timestamptz', nullable: true })
  processedAt?: Date | null;

  @Column({ name: 'failed_at', type: 'timestamptz', nullable: true })
  failedAt?: Date | null;

  @Column({ name: 'failure_reason', type: 'text', nullable: true })
  failureReason?: string | null;
}
