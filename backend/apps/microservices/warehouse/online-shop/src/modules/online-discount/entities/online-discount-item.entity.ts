import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'online_discount_item' })
@Index('ux_online_discount_item_discount_variant', ['discountId', 'bookVariantId'], {
  unique: true,
})
@Index('ix_online_discount_item_variant', ['bookVariantId'])
export class OnlineDiscountItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'discount_id', type: 'integer' })
  discountId: number;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @CreateDateColumn({ name: 'createdAt', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updatedAt', type: 'timestamptz' })
  updatedAt: Date;
}
