import { Extender } from '@common/entities/base.entity';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';

export const CATEGORY_ITEM_TYPES = ['book', 'product'] as const;
export type CategoryItemType = (typeof CATEGORY_ITEM_TYPES)[number];

@Entity({ name: 'category' })
@Index('ux_category_slug_active', ['slug'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_category_active_created', ['isActive', 'createdAt'])
export class Category extends Extender {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255 })
  slug: string;

  @Column({
    name: 'item_type',
    type: 'enum',
    enum: CATEGORY_ITEM_TYPES,
    default: 'book',
  })
  itemType: CategoryItemType;

  @Column({ name: 'is_home_visible', type: 'boolean', default: false })
  isHomeVisible: boolean;

  @Column({ name: 'parent_id', type: 'integer', nullable: true })
  parentId: number | null;

  @ManyToOne(() => Category, (category) => category.children, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'parent_id' })
  parent: Category | null;

  @OneToMany(() => Category, (category) => category.parent)
  children: Category[];
}
