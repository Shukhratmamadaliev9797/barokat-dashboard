import { Column, Entity, Index, OneToMany } from 'typeorm';
import { Extender } from '@common/entities/base.entity';
import { SalaryPaymentLine } from './salary-payment-line.entity';

@Entity({ name: 'salary_payment' })
@Index('ix_salary_payment_active_created', ['isActive', 'createdAt'])
@Index('ix_salary_payment_paid_at', ['paidAt'])
export class SalaryPayment extends Extender {
  @Column({ name: 'paid_at', type: 'timestamptz' })
  paidAt: Date;

  @Column({ name: 'paid_by_user', type: 'varchar', length: 255, nullable: true })
  paidByUser?: string | null;

  @OneToMany(() => SalaryPaymentLine, (line) => line.salaryPayment, {
    cascade: ['insert'],
    eager: true,
  })
  lines: SalaryPaymentLine[];
}
