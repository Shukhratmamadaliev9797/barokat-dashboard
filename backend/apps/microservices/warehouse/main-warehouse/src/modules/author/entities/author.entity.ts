import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'author' })
@Index('ux_author_name_active', ['name'], { unique: true, where: '"isActive" = true' })
@Index('ix_author_active_created', ['isActive', 'createdAt'])
export class Author extends Extender {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ name: 'image_url', type: 'varchar', length: 500, nullable: true })
  imageUrl?: string;

  @Column({ name: 'is_top', type: 'boolean', default: false })
  isTop: boolean;

  @Column({ type: 'text', nullable: true })
  description?: string;
}
