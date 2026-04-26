import { Column, Entity, Index } from 'typeorm';
import { Extender } from './base.entity';

@Entity({ name: 'user_branch' })
@Index('ux_user_branch_user_branch_active', ['userId', 'branchId'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_user_branch_branch_active', ['branchId', 'isActive'])
@Index('ix_user_branch_user_active', ['userId', 'isActive'])
export class UserBranch extends Extender {
  @Column({ name: 'user_id', type: 'integer' })
  userId: number;

  @Column({ name: 'branch_id', type: 'integer' })
  branchId: number;

  @Column({ name: 'is_primary', type: 'boolean', default: false })
  isPrimary: boolean;
}
