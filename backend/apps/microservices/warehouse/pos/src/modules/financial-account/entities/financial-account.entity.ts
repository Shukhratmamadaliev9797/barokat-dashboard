import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const FINANCIAL_ACCOUNT_OWNER_TYPES = [
  'supplier',
  'customer',
  'employee',
  'warehouse',
] as const;
export type FinancialAccountOwnerType = (typeof FINANCIAL_ACCOUNT_OWNER_TYPES)[number];

@Entity({ name: 'financial_account' })
@Index('ux_financial_account_owner', ['ownerType', 'ownerId'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_financial_account_owner', ['ownerType', 'ownerId'])
@Index('ix_financial_account_active_created', ['isActive', 'createdAt'])
export class FinancialAccount extends Extender {
  @Column({ name: 'owner_type', type: 'varchar', length: 20 })
  ownerType: FinancialAccountOwnerType;

  @Column({ name: 'owner_id', type: 'integer' })
  ownerId: number;

  @Column({ type: 'text', nullable: true })
  notes?: string;
}
