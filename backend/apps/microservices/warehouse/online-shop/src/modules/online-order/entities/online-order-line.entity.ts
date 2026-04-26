import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';
import type { OnlineDiscountType } from '../../online-discount/entities/online-discount.entity';

@Entity({ name: 'online_order_line' })
@Index('ix_online_order_line_order', ['orderId'])
@Index('ix_online_order_line_variant', ['bookVariantId'])
export class OnlineOrderLine extends Extender {
  @Column({ name: 'order_id', type: 'integer' })
  orderId: number;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({
    name: 'title_snapshot',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  titleSnapshot?: string | null;

  @Column({ type: 'integer' })
  quantity: number;

  @Column({
    name: 'original_unit_price',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  originalUnitPrice: string;

  @Column({
    name: 'final_unit_price',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  finalUnitPrice: string;

  @Column({ name: 'discount_id', type: 'integer', nullable: true })
  discountId?: number | null;

  @Column({
    name: 'discount_type',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  discountType?: OnlineDiscountType | null;

  @Column({
    name: 'discount_value',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  discountValue?: string | null;

  @Column({
    name: 'discount_amount_per_unit',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  discountAmountPerUnit: string;

  @Column({
    name: 'line_discount_total',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  lineDiscountTotal: string;
}
