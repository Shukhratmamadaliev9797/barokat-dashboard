import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const ONLINE_DISCOUNT_TYPES = [
  'percent',
  'fixed_amount',
  'fixed_price',
] as const;
export type OnlineDiscountType = (typeof ONLINE_DISCOUNT_TYPES)[number];

@Entity({ name: 'online_discount' })
@Index('ix_online_discount_active_window', ['isActive', 'startsAt', 'endsAt'])
@Index('ix_online_discount_active_created', ['isActive', 'createdAt'])
export class OnlineDiscount extends Extender {
  @Column({ name: 'name', type: 'varchar', length: 255, nullable: true })
  name?: string | null;

  @Column({
    name: 'discount_type',
    type: 'enum',
    enum: ONLINE_DISCOUNT_TYPES,
  })
  discountType: OnlineDiscountType;

  @Column({ name: 'discount_value', type: 'numeric', precision: 12, scale: 2 })
  discountValue: string;

  @Column({ name: 'starts_at', type: 'timestamptz', nullable: true })
  startsAt?: Date | null;

  @Column({ name: 'ends_at', type: 'timestamptz', nullable: true })
  endsAt?: Date | null;
}
