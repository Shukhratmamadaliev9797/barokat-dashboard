import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';
import type {
  FinancialTransactionDirection,
  PaymentMethod,
  SupportedCurrency,
} from '../../financial-transaction/helpers/financial-transaction.enums';

@Entity({ name: 'supplier_payment' })
@Index('ux_supplier_payment_ft_active', ['financialTransactionId'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ux_supplier_payment_doc_no_active', ['documentNumber'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_supplier_payment_supplier_created', ['supplierId', 'createdAt'])
@Index('ix_supplier_payment_active_created', ['isActive', 'createdAt'])
export class SupplierPayment extends Extender {
  @Column({ name: 'document_number', type: 'varchar', length: 40, nullable: true })
  documentNumber?: string;

  @Column({ name: 'supplier_id', type: 'integer' })
  supplierId: number;

  @Column({ name: 'financial_transaction_id', type: 'integer', nullable: true })
  financialTransactionId?: number;

  @Column({ type: 'varchar', length: 6 })
  direction: FinancialTransactionDirection;

  @Column({ type: 'numeric', precision: 14, scale: 2, default: '0' })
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

  @Column({ name: 'payment_method', type: 'varchar', length: 20, nullable: true })
  paymentMethod?: PaymentMethod;

  @Column({ name: 'payment_date', type: 'timestamptz' })
  paymentDate: Date;

  @Column({ name: 'transaction_date', type: 'timestamptz' })
  transactionDate: Date;

  @Column({ type: 'text', nullable: true })
  notes?: string;
}
