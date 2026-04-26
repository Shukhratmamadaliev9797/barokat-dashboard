import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import type {
  PaymentMethod,
  SupportedCurrency,
} from '../../financial-transaction/helpers/financial-transaction.enums';
import type { CashFlowLineFlowType } from '../helpers/cash-flow.enums';
import { CashFlowDocument } from './cash-flow-document.entity';

@Entity({ name: 'cash_flow_line' })
@Index('ix_cash_flow_line_document', ['cashFlowDocumentId'])
@Index('ix_cash_flow_line_financial_tx', ['financialTransactionId'])
export class CashFlowLine extends Extender {
  @Column({ name: 'cash_flow_document_id', type: 'integer' })
  cashFlowDocumentId: number;

  @ManyToOne(() => CashFlowDocument, (doc) => doc.lines, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'cash_flow_document_id' })
  document?: CashFlowDocument;

  @Column({ type: 'varchar', length: 200 })
  action: string;

  @Column({ name: 'payment_method', type: 'varchar', length: 20 })
  paymentMethod: PaymentMethod;

  @Column({ name: 'flow_type', type: 'varchar', length: 10 })
  flowType: CashFlowLineFlowType;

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

  @Column({ type: 'text', nullable: true })
  note?: string;

  @Column({ name: 'financial_transaction_id', type: 'integer', nullable: true })
  financialTransactionId?: number;
}
