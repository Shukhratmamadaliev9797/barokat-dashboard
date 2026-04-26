import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';
import type {
  FinancialTransactionDirection,
  FinancialTransactionType,
  PaymentMethod,
  ReferenceType,
  SupportedCurrency,
} from '../helpers/financial-transaction.enums';

@Entity({ name: 'financial_transaction' })
@Index(
  'ix_ft_account_currency_date',
  ['financialAccountId', 'currency', 'transactionDate'],
  {
    where: '"isActive" = true',
  },
)
@Index('ix_ft_branch_date', ['branchId', 'transactionDate'], {
  where: '"isActive" = true',
})
@Index('ix_ft_reference', ['referenceType', 'referenceId'])
@Index('ix_ft_type_date', ['type', 'transactionDate'])
@Index('ix_financial_transaction_active_created', ['isActive', 'createdAt'])
export class FinancialTransaction extends Extender {
  @Column({ name: 'financial_account_id', type: 'integer' })
  financialAccountId: number;

  @Column({ type: 'varchar', length: 30 })
  type: FinancialTransactionType;

  @Column({ type: 'varchar', length: 6 })
  direction: FinancialTransactionDirection;

  @Column({ type: 'numeric', precision: 14, scale: 2 })
  amount: string;

  @Column({ type: 'varchar', length: 4 })
  currency: SupportedCurrency;

  @Column({
    name: 'exchange_rate',
    type: 'numeric',
    precision: 12,
    scale: 4,
    default: '1',
  })
  exchangeRate: string;

  @Column({ name: 'amount_in_uzs', type: 'numeric', precision: 16, scale: 2 })
  amountInUzs: string;

  @Column({
    name: 'payment_method',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  paymentMethod?: PaymentMethod;

  @Column({ name: 'reference_id', type: 'integer', nullable: true })
  referenceId?: number;

  @Column({
    name: 'reference_type',
    type: 'varchar',
    length: 30,
    nullable: true,
  })
  referenceType?: ReferenceType;

  @Column({ name: 'branch_id', type: 'integer', nullable: true })
  branchId?: number;

  @Column({ name: 'transaction_date', type: 'timestamptz' })
  transactionDate: Date;

  @Column({ type: 'text', nullable: true })
  notes?: string;
}
