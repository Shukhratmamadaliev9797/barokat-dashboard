import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';
import { BOOK_ITEM_TYPES, type BookItemType } from '../../book/entities/book.entity';

@Entity({ name: 'book_collection' })
@Index('ux_book_collection_slug_active', ['slug'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_book_collection_active_created', ['isActive', 'createdAt'])
export class BookCollection extends Extender {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255 })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ name: 'image_url', type: 'varchar', length: 500, nullable: true })
  imageUrl?: string;

  @Column({
    name: 'item_type',
    type: 'enum',
    enum: BOOK_ITEM_TYPES,
    default: 'book',
  })
  itemType: BookItemType;

  @Column({ name: 'starts_at', type: 'timestamptz', nullable: true })
  startsAt?: Date;

  @Column({ name: 'ends_at', type: 'timestamptz', nullable: true })
  endsAt?: Date;

  @Column({ name: 'sort_order', type: 'integer', default: 0 })
  sortOrder: number;
}
