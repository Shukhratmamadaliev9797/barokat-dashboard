import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'client' })
@Index('ux_client_name_surname_active', ['name', 'surname'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_client_active_created', ['isActive', 'createdAt'])
export class Client extends Extender {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  surname: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  telephone?: string;

  @Column({ name: 'telephone_2', type: 'varchar', length: 50, nullable: true })
  telephone2?: string;

  @Column({ type: 'text', nullable: true })
  address?: string;

  @Column({ type: 'date', nullable: true })
  term?: string;

  @Column({ name: 'assigned_user_id', type: 'integer', nullable: true })
  assignedUserId?: number;

  @Column({ name: 'financial_account_id', type: 'integer', nullable: true })
  financialAccountId?: number;
}
