import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const BRANCH_PAYMENT_STATUSES = ['active', 'cancelled'] as const;
export type BranchPaymentStatus = (typeof BRANCH_PAYMENT_STATUSES)[number];

@Entity({ name: 'branch_payment' })
@Index('ux_branch_payment_ft_active', ['financialTransactionId'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ux_branch_payment_doc_no_active', ['documentNumber'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_branch_payment_branch_created', ['branchId', 'createdAt'])
@Index('ix_branch_payment_active_created', ['isActive', 'createdAt'])
export class BranchPayment extends Extender {
  @Column({ name: 'branch_id', type: 'integer' })
  branchId: number;

  @Column({ name: 'financial_transaction_id', type: 'integer', nullable: true })
  financialTransactionId?: number;

  @Column({ name: 'reversal_transaction_id', type: 'integer', nullable: true })
  reversalTransactionId?: number;

  @Column({ name: 'document_number', type: 'varchar', length: 40, nullable: true })
  documentNumber?: string;

  @Column({ name: 'payment_type', type: 'varchar', length: 20 })
  paymentType: 'SOM' | 'DOLLAR' | 'KARTA';

  @Column({ type: 'numeric', precision: 14, scale: 2, default: '0' })
  amount: string;

  @Column({ type: 'varchar', length: 4 })
  currency: 'UZS' | 'USD' | 'CARD';

  @Column({
    name: 'exchange_rate',
    type: 'numeric',
    precision: 12,
    scale: 4,
    default: '1',
  })
  exchangeRate: string;

  @Column({ name: 'payment_method', type: 'varchar', length: 20, nullable: true })
  paymentMethod?: string;

  @Column({ name: 'transaction_date', type: 'timestamptz' })
  transactionDate: Date;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ type: 'varchar', length: 20, default: "'active'" })
  status: BranchPaymentStatus;

  @Column({ name: 'cancelled_at', type: 'timestamptz', nullable: true })
  cancelledAt?: Date;
}
