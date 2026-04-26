import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Extender } from '@common/entities/base.entity';
import { User } from '@common/entities/user.entity';

export type EmployeeAdvancePaymentType = 'som' | 'dollar' | 'otkazma';
export type EmployeePaymentEntryType = 'advance' | 'salary';

@Entity({ name: 'employee_advance_payment' })
@Index('ix_employee_advance_payment_active_created', ['isActive', 'createdAt'])
@Index('ix_employee_advance_payment_employee_date', ['employeeId', 'paymentDate'])
export class EmployeeAdvancePayment extends Extender {
  @Column({ name: 'employee_id', type: 'integer' })
  employeeId: number;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'employee_id' })
  employee: User;

  @Column({ name: 'payment_date', type: 'timestamptz' })
  paymentDate: Date;

  @Column({ name: 'payment_type', type: 'varchar', length: 20 })
  paymentType: EmployeeAdvancePaymentType;

  @Column({ name: 'entry_type', type: 'varchar', length: 20, default: 'advance' })
  entryType: EmployeePaymentEntryType;

  @Column({ name: 'amount', type: 'numeric', precision: 14, scale: 2 })
  amount: string;

  @Column({ name: 'monthly_salary_snapshot', type: 'numeric', precision: 14, scale: 2, default: 0 })
  monthlySalarySnapshot: string;

  @Column({ name: 'remaining_salary_snapshot', type: 'numeric', precision: 14, scale: 2, default: 0 })
  remainingSalarySnapshot: string;

  @Column({ name: 'paid_by_user', type: 'varchar', length: 255, nullable: true })
  paidByUser?: string | null;

  @Column({ name: 'note', type: 'text', nullable: true })
  note?: string | null;

  @Column({ name: 'financial_account_id', type: 'integer', nullable: true })
  financialAccountId?: number | null;

  @Column({ name: 'financial_transaction_id', type: 'integer', nullable: true })
  financialTransactionId?: number | null;
}
