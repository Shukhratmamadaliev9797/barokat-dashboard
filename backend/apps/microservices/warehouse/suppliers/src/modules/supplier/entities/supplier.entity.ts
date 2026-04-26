import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'supplier' })
@Index('ux_supplier_name_active', ['name'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_supplier_active_created', ['isActive', 'createdAt'])
export class Supplier extends Extender {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  telephone?: string;

  @Column({ name: 'telephone_2', type: 'varchar', length: 50, nullable: true })
  telephone2?: string;

  @Column({ type: 'text', nullable: true })
  address?: string;

  @Column({ type: 'date', nullable: true })
  term?: string;

  // Plan2 ledger link. Balances are derived from financial_transaction, not stored here.
  @Column({ name: 'financial_account_id', type: 'integer', nullable: true })
  financialAccountId?: number;
}
