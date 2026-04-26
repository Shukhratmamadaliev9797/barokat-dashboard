import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const BOOK_ITEM_TYPES = ['book', 'product'] as const;
export type BookItemType = (typeof BOOK_ITEM_TYPES)[number];
export const BOOK_UNITS = ['gram', 'dona', 'qadoq'] as const;
export type BookUnit = (typeof BOOK_UNITS)[number];

@Entity({ name: 'book' })
@Index('ux_book_slug_active', ['slug'], { unique: true, where: '"isActive" = true' })
@Index('ux_book_item_type_normalized_title_active', ['itemType', 'normalizedTitle'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_book_active_created', ['isActive', 'createdAt'])
export class Book extends Extender {
  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ name: 'normalized_title', type: 'varchar', length: 255 })
  normalizedTitle: string;

  @Column({ type: 'varchar', length: 255 })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({
    name: 'item_type',
    type: 'enum',
    enum: BOOK_ITEM_TYPES,
    default: 'book',
  })
  itemType: BookItemType;

  @Column({ type: 'varchar', length: 255, nullable: true })
  marking?: string;

  @Column({
    type: 'enum',
    enum: BOOK_UNITS,
    nullable: true,
  })
  unit?: BookUnit;

  @Column({ name: 'product_name', type: 'varchar', length: 255, nullable: true })
  productName?: string;

  @Column({ name: 'is_visible_in_warehouse', type: 'boolean', default: true })
  isVisibleInWarehouse: boolean;
}
