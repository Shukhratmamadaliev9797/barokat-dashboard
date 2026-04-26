import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const PUBLISHER_ITEM_TYPES = ['book', 'product'] as const;
export type PublisherItemType = (typeof PUBLISHER_ITEM_TYPES)[number];

@Entity({ name: 'publisher' })
@Index('ux_publisher_name_item_type_active', ['name', 'itemType'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_publisher_active_created', ['isActive', 'createdAt'])
export class Publisher extends Extender {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ name: 'image_url', type: 'varchar', length: 500, nullable: true })
  imageUrl?: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({
    name: 'item_type',
    type: 'enum',
    enum: PUBLISHER_ITEM_TYPES,
    default: 'book',
  })
  itemType: PublisherItemType;
}
