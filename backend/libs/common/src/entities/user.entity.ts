// libs/common/src/entities/user.entity.ts
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Extender } from './base.entity';
import { Role } from '@access-control/entities/role.entity';

export const USER_EMPLOYMENT_STATUSES = ['active', 'terminated'] as const;
export type UserEmploymentStatus = (typeof USER_EMPLOYMENT_STATUSES)[number];

@Entity({ name: 'user' })
@Index('ux_user_username_active', ['username'], {
  unique: true,
  where: `"isActive" = true AND employment_status = 'active'`,
})
@Index('ix_user_active_created', ['isActive', 'createdAt'])
export class User extends Extender {
  @Column()
  username: string;

  @Column()
  password: string;

  @Column({ type: 'varchar', nullable: true })
  name?: string | null;

  @Column({ type: 'varchar', nullable: true })
  surname?: string | null;

  @Column({ type: 'varchar', name: 'phone_number', nullable: true })
  phoneNumber?: string | null;

  @Column({ type: 'varchar', nullable: true })
  email?: string | null;

  @Column({ type: 'varchar', nullable: true })
  address?: string | null;

  @Column({ name: 'monthly_salary', type: 'numeric', precision: 14, scale: 2, nullable: true })
  monthlySalary?: string | null;

  @Column({ name: 'arrival_time', type: 'varchar', length: 5, nullable: true })
  arrivalTime?: string | null;

  @Column({ name: 'departure_time', type: 'varchar', length: 5, nullable: true })
  departureTime?: string | null;

  @Column({
    name: 'employment_status',
    type: 'varchar',
    length: 20,
    default: 'active',
  })
  employmentStatus: UserEmploymentStatus;

  @Column({ name: 'role_id' })
  roleId: number;

  @ManyToOne(() => Role, { eager: true })
  @JoinColumn({ name: 'role_id' })
  role: Role;
}
