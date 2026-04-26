import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'online_hero_banner' })
@Index('ix_online_hero_banner_active_sort_created', [
  'isActive',
  'sortOrder',
  'createdAt',
])
export class OnlineHeroBanner extends Extender {
  @Column({ name: 'image_url', type: 'varchar', length: 1000 })
  imageUrl: string;

  @Column({ name: 'link_url', type: 'varchar', length: 1000, nullable: true })
  linkUrl?: string | null;

  @Column({ name: 'sort_order', type: 'integer', default: 0 })
  sortOrder: number;
}

