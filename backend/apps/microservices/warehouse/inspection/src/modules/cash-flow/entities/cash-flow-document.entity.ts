import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import type { CashFlowStatus } from '../helpers/cash-flow.enums';
import { CashFlowLine } from './cash-flow-line.entity';

@Entity({ name: 'cash_flow_document' })
@Index('ix_cash_flow_document_status_date', ['status', 'documentDate'])
@Index('ix_cash_flow_document_branch_date', ['branchId', 'documentDate'])
export class CashFlowDocument extends Extender {
  @Column({
    name: 'document_number',
    type: 'varchar',
    length: 50,
    unique: true,
  })
  documentNumber: string;

  @Column({ name: 'document_date', type: 'timestamptz' })
  documentDate: Date;

  @Column({ type: 'varchar', length: 20, default: 'confirmed' })
  status: CashFlowStatus;

  @Column({ name: 'financial_account_id', type: 'integer' })
  financialAccountId: number;

  @Column({ name: 'branch_id', type: 'integer', nullable: true })
  branchId?: number;

  @Column({
    name: 'total_in_uzs',
    type: 'numeric',
    precision: 16,
    scale: 2,
    default: '0',
  })
  totalInUzs: string;

  @Column({
    name: 'total_out_uzs',
    type: 'numeric',
    precision: 16,
    scale: 2,
    default: '0',
  })
  totalOutUzs: string;

  @Column({
    name: 'usd_rate_snapshot',
    type: 'numeric',
    precision: 12,
    scale: 4,
    nullable: true,
  })
  usdRateSnapshot?: string | null;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({
    name: 'confirmed_by',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  confirmedBy?: string;

  @Column({
    name: 'cancelled_by',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  cancelledBy?: string;

  @OneToMany(() => CashFlowLine, (line) => line.document)
  lines?: CashFlowLine[];
}
