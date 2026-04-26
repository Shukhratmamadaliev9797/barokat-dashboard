import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'book_collection_item' })
@Index(
  'ux_book_collection_item_collection_variant_active',
  ['collectionId', 'bookVariantId'],
  { unique: true, where: '"isActive" = true' },
)
@Index('ix_book_collection_item_collection_active_sort', [
  'collectionId',
  'isActive',
  'sortOrder',
])
export class BookCollectionItem extends Extender {
  @Column({ name: 'collection_id', type: 'integer' })
  collectionId: number;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({ name: 'sort_order', type: 'integer', default: 0 })
  sortOrder: number;
}

