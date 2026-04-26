import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import {
  type SaleDocumentCurrency,
  type SalePaymentChannel,
  type SaleReceiptMode,
  type SaleDocumentStatus,
  type SalePartyType,
  type SaleType,
  type SaleWalletCurrency,
} from '../helpers/sale-document.enums';
import { SaleDocumentLine } from './sale-document-line.entity';
import { SalePaymentLine } from './sale-payment-line.entity';

@Entity({ name: 'branch_sale_document' })
@Index('ix_sale_document_status_date', ['status', 'createdAt'])
@Index('ix_sale_document_party', ['partyType', 'partyId'])
export class SaleDocument extends Extender {
  @Column({ name: 'document_number', type: 'varchar', length: 50, unique: true })
  documentNumber: string;

  @Column({ type: 'varchar', length: 30, default: 'draft' })
  status: SaleDocumentStatus;

  @Column({ name: 'sale_type', type: 'varchar', length: 40, default: 'retail_cash' })
  saleType: SaleType;

  @Column({ name: 'party_type', type: 'varchar', length: 20, default: 'none' })
  partyType: SalePartyType;

  @Column({ name: 'party_id', type: 'integer', nullable: true })
  partyId?: number;

  @Column({ type: 'varchar', length: 4, default: 'UZS' })
  currency: SaleDocumentCurrency;

  @Column({ name: 'exchange_rate', type: 'numeric', precision: 12, scale: 4, default: '1' })
  exchangeRate: string;

  @Column({ name: 'warehouse_id', type: 'integer', nullable: true })
  warehouseId?: number;

  @Column({ name: 'branch_id', type: 'integer', nullable: true })
  branchId?: number;

  @Column({ name: 'seller_id', type: 'integer', nullable: true })
  sellerId?: number;

  @Column({ name: 'receipt_mode', type: 'varchar', length: 20, nullable: true })
  receiptMode?: SaleReceiptMode;

  @Column({ name: 'payment_channel', type: 'varchar', length: 20, nullable: true })
  paymentChannel?: SalePaymentChannel;

  @Column({ name: 'wallet_currency', type: 'varchar', length: 4, nullable: true })
  walletCurrency?: SaleWalletCurrency;

  @Column({ type: 'numeric', precision: 16, scale: 2, default: '0' })
  subtotal: string;

  @Column({ name: 'discount_total', type: 'numeric', precision: 16, scale: 2, default: '0' })
  discountTotal: string;

  @Column({ name: 'grand_total', type: 'numeric', precision: 16, scale: 2, default: '0' })
  grandTotal: string;

  @Column({ name: 'paid_total', type: 'numeric', precision: 16, scale: 2, default: '0' })
  paidTotal: string;

  @Column({ name: 'debt_total', type: 'numeric', precision: 16, scale: 2, default: '0' })
  debtTotal: string;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ name: 'confirmed_at', type: 'timestamptz', nullable: true })
  confirmedAt?: Date;

  @Column({ name: 'confirmed_by', type: 'varchar', length: 255, nullable: true })
  confirmedBy?: string;

  @Column({ name: 'archived_at', type: 'timestamptz', nullable: true })
  archivedAt?: Date;

  @Column({ name: 'archived_by', type: 'varchar', length: 255, nullable: true })
  archivedBy?: string;

  @Column({ name: 'archive_note', type: 'text', nullable: true })
  archiveNote?: string;

  @OneToMany(() => SaleDocumentLine, (line) => line.saleDocument)
  lines?: SaleDocumentLine[];

  @OneToMany(() => SalePaymentLine, (payment) => payment.saleDocument)
  payments?: SalePaymentLine[];
}
