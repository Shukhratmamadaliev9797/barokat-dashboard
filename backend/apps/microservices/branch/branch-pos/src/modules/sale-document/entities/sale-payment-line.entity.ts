import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import type {
  SalePaymentLineCurrency,
  SalePaymentLineMethod,
} from '../helpers/sale-document.enums';
import { SaleDocument } from './sale-document.entity';

@Entity({ name: 'branch_sale_payment_line' })
@Index('ix_sale_payment_line_doc', ['saleDocumentId'])
export class SalePaymentLine extends Extender {
  @Column({ name: 'branch_sale_document_id', type: 'integer', nullable: true })
  legacyBranchSaleDocumentId?: number;

  @Column({ name: 'sale_document_id', type: 'integer' })
  saleDocumentId: number;

  @ManyToOne(() => SaleDocument, (doc) => doc.payments)
  @JoinColumn({ name: 'sale_document_id' })
  saleDocument?: SaleDocument;

  @Column({ name: 'method', type: 'varchar', length: 20 })
  method: SalePaymentLineMethod;

  @Column({ name: 'currency', type: 'varchar', length: 4 })
  currency: SalePaymentLineCurrency;

  @Column({ name: 'amount', type: 'numeric', precision: 14, scale: 2 })
  amount: string;

  @Column({ name: 'exchange_rate', type: 'numeric', precision: 12, scale: 4, default: '1' })
  exchangeRate: string;

  @Column({ name: 'amount_in_uzs', type: 'numeric', precision: 16, scale: 2 })
  amountInUzs: string;

  @Column({ name: 'external_ref', type: 'varchar', length: 255, nullable: true })
  externalRef?: string;

  @Column({ type: 'text', nullable: true })
  notes?: string;
}
