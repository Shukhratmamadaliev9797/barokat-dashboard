import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const ONLINE_NOTIFICATION_CATEGORIES = [
  'order_created',
  'order_checked',
  'payment_pending',
  'order_sold',
  'order_delivered',
  'order_rejected',
  'order_cancelled',
  'system',
] as const;

export type OnlineNotificationCategory =
  (typeof ONLINE_NOTIFICATION_CATEGORIES)[number];

@Entity({ name: 'online_notification' })
@Index('ix_online_notification_client_unread', [
  'clientId',
  'isRead',
  'createdAt',
])
@Index('ix_online_notification_order_created', ['orderId', 'createdAt'])
export class OnlineNotification extends Extender {
  @Column({ name: 'client_id', type: 'integer', nullable: true })
  clientId?: number | null;

  @Column({ name: 'order_id', type: 'integer', nullable: true })
  orderId?: number | null;

  @Column({
    type: 'varchar',
    length: 40,
    default: 'system',
  })
  category: OnlineNotificationCategory;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  message?: string | null;

  @Column({ name: 'is_read', type: 'boolean', default: false })
  isRead: boolean;

  @Column({ name: 'read_at', type: 'timestamptz', nullable: true })
  readAt?: Date | null;

  @Column({ name: 'meta', type: 'jsonb', nullable: true })
  meta?: Record<string, unknown> | null;
}
