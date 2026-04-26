import { Column, Entity, Index, JoinTable, ManyToMany } from 'typeorm';
import { Extender } from '@common/entities/base.entity';
import { Permission } from './permission.entity';

@Entity({ name: 'role' })
@Index('ux_role_name_active', ['name'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_role_active_created', ['isActive', 'createdAt'])
export class Role extends Extender {
  @Column()
  name: string;

  @ManyToMany(() => Permission, {
    eager: true,
    cascade: ['insert', 'update'],
  })
  @JoinTable({
    name: 'permission_role',
    joinColumn: { name: 'role_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'permission_id', referencedColumnName: 'id' },
  })
  permissions: Permission[];
}
