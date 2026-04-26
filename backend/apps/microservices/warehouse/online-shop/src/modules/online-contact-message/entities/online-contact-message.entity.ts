import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const ONLINE_CONTACT_MESSAGE_STATUSES = [
  'new',
  'read',
  'closed',
] as const;

export type OnlineContactMessageStatus =
  (typeof ONLINE_CONTACT_MESSAGE_STATUSES)[number];

@Entity({ name: 'online_contact_message' })
@Index('ix_online_contact_message_status_created', ['status', 'createdAt'])
@Index('ix_online_contact_message_client_created', ['clientId', 'createdAt'])
export class OnlineContactMessage extends Extender {
  @Column({ name: 'client_id', type: 'integer', nullable: true })
  clientId?: number | null;

  @Column({ name: 'customer_name', type: 'varchar', length: 255 })
  customerName: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  telephone?: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email?: string | null;

  @Column({ type: 'text' })
  message: string;

  @Column({ type: 'varchar', length: 20, default: 'new' })
  status: OnlineContactMessageStatus;

  @Column({
    name: 'read_by_user_id',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  readByUserId?: string | null;

  @Column({ name: 'read_at', type: 'timestamptz', nullable: true })
  readAt?: Date | null;
}
