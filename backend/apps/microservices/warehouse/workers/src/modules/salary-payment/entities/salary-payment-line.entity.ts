import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Extender } from '@common/entities/base.entity';
import { SalaryPayment } from './salary-payment.entity';
import { User } from '@common/entities/user.entity';

export type SalaryPaymentType = 'som' | 'dollar' | 'otkazma';

@Entity({ name: 'salary_payment_line' })
@Index('ix_salary_payment_line_active_created', ['isActive', 'createdAt'])
@Index('ix_salary_payment_line_doc', ['salaryPaymentId'])
@Index('ix_salary_payment_line_employee', ['employeeId'])
export class SalaryPaymentLine extends Extender {
  @Column({ name: 'salary_payment_id' })
  salaryPaymentId: number;

  @ManyToOne(() => SalaryPayment, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'salary_payment_id' })
  salaryPayment: SalaryPayment;

  @Column({ name: 'employee_id' })
  employeeId: number;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'employee_id' })
  employee: User;

  @Column({ name: 'payment_type', type: 'varchar', length: 20 })
  paymentType: SalaryPaymentType;

  @Column({ name: 'monthly_salary', type: 'numeric', precision: 14, scale: 2, default: 0 })
  monthlySalary: string;

  @Column({ name: 'amount', type: 'numeric', precision: 14, scale: 2 })
  amount: string;
}
