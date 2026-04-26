import { Column, Entity, Index } from 'typeorm';
import { Extender } from '@common/entities/base.entity';

@Entity({ name: 'permission' })
@Index('ux_permission_method_path_active', ['method', 'path'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_permission_active_created', ['isActive', 'createdAt'])
@Index('ix_permission_path', ['path'])
export class Permission extends Extender {
  @Column()
  method: string;

  @Column()
  path: string;
}
