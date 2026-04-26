import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import type { SaleDocumentCurrency, SalePartyType } from '../../sale-document/helpers/sale-document.enums';
import { SaleReturnLine } from './sale-return-line.entity';
import type { SaleReturnMode, SaleReturnStatus } from '../helpers/sale-return.enums';

@Entity({ name: 'branch_sale_return_document' })
@Index('ix_sale_return_document_sale', ['saleDocumentId'])
@Index('ix_sale_return_document_status_date', ['status', 'createdAt'])
export class SaleReturnDocument extends Extender {
  @Column({ name: 'document_number', type: 'varchar', length: 50, unique: true })
  documentNumber: string;

  @Column({ name: 'sale_document_id', type: 'integer', nullable: true })
  saleDocumentId?: number;

  @Column({ name: 'branch_sale_document_id', type: 'integer', nullable: true })
  legacyBranchSaleDocumentId?: number;

  @Column({ name: 'branch_id', type: 'integer' })
  branchId: number;

  @Column({ type: 'varchar', length: 30, default: 'linked' })
  mode: SaleReturnMode;

  @Column({ name: 'party_type', type: 'varchar', length: 20, default: 'none' })
  partyType: SalePartyType;

  @Column({ name: 'party_id', type: 'integer', nullable: true })
  partyId?: number;

  @Column({ type: 'varchar', length: 4, default: 'UZS' })
  currency: SaleDocumentCurrency;

  @Column({ name: 'exchange_rate', type: 'numeric', precision: 12, scale: 4, default: '1' })
  exchangeRate: string;

  @Column({ name: 'refund_total', type: 'numeric', precision: 16, scale: 2, default: '0' })
  refundTotal: string;

  @Column({ name: 'refund_method', type: 'varchar', length: 20, nullable: true })
  refundMethod?: string;

  @Column({ type: 'varchar', length: 20, default: 'draft' })
  status: SaleReturnStatus;

  @Column({ name: 'approved_by', type: 'varchar', length: 255, nullable: true })
  approvedBy?: string;

  @Column({ type: 'text', nullable: true })
  reason?: string;

  @OneToMany(() => SaleReturnLine, (line) => line.saleReturnDocument)
  lines?: SaleReturnLine[];
}
