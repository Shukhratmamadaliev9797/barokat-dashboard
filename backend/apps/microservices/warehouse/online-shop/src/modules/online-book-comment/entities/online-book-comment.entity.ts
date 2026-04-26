import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const ONLINE_BOOK_COMMENT_STATUSES = [
  'pending',
  'approved',
  'rejected',
] as const;

export type OnlineBookCommentStatus =
  (typeof ONLINE_BOOK_COMMENT_STATUSES)[number];

@Entity({ name: 'online_book_comment' })
@Index('ix_online_book_comment_book_status_created', [
  'bookId',
  'status',
  'createdAt',
])
@Index('ix_online_book_comment_variant_status_created', [
  'bookVariantId',
  'status',
  'createdAt',
])
@Index('ix_online_book_comment_client_created', ['clientId', 'createdAt'])
@Index(
  'ux_online_book_comment_client_book_active',
  ['clientId', 'bookId', 'isActive'],
  {
    unique: true,
  },
)
export class OnlineBookComment extends Extender {
  @Column({ name: 'client_id', type: 'integer', nullable: true })
  clientId?: number | null;

  @Column({ name: 'book_id', type: 'integer' })
  bookId: number;

  @Column({ name: 'book_variant_id', type: 'integer', nullable: true })
  bookVariantId?: number | null;

  @Column({ type: 'smallint', nullable: true })
  rating?: number | null;

  @Column({ type: 'text' })
  comment: string;

  @Column({ type: 'varchar', length: 20, default: 'pending' })
  status: OnlineBookCommentStatus;

  @Column({
    name: 'moderated_by_user_id',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  moderatedByUserId?: string | null;

  @Column({ name: 'moderated_at', type: 'timestamptz', nullable: true })
  moderatedAt?: Date | null;

  @Column({ name: 'rejection_reason', type: 'text', nullable: true })
  rejectionReason?: string | null;
}
