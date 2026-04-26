import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { InventoryDocumentLine } from './inventory-document-line.entity';

export type InventoryDocumentStatus =
  | 'in_progress'
  | 'confirmed'
  | 'cancelled';
export const INVENTORY_DOCUMENT_STATUSES = [
  'in_progress',
  'confirmed',
  'cancelled',
] as const;

@Entity({ name: 'branch_inventory_document' })
@Index('ix_branch_inventory_document_status', ['status'])
@Index('ix_branch_inventory_document_branch', ['branchId'])
@Index('ix_branch_inventory_document_counted_at', ['countedAt'])
export class InventoryDocument extends Extender {
  @Column({
    name: 'document_number',
    type: 'varchar',
    length: 50,
    unique: true,
  })
  documentNumber: string;

  @Column({ type: 'varchar', length: 20, default: 'in_progress' })
  status: InventoryDocumentStatus;

  @Column({ name: 'branch_id', type: 'integer' })
  branchId: number;

  @Column({ name: 'counted_at', type: 'timestamptz' })
  countedAt: Date;

  @Column({ name: 'responsible_user_id', type: 'integer', nullable: true })
  responsibleUserId?: number;

  @Column({
    name: 'responsible_name',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  responsibleName?: string;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({
    name: 'in_progress_started_at',
    type: 'timestamptz',
    nullable: true,
  })
  inProgressStartedAt?: Date;

  @Column({ name: 'snapshot_taken_at', type: 'timestamptz', nullable: true })
  snapshotTakenAt?: Date;

  @Column({ name: 'last_recheck_at', type: 'timestamptz', nullable: true })
  lastRecheckAt?: Date;

  @Column({ name: 'recheck_required', type: 'boolean', default: false })
  recheckRequired: boolean;

  @Column({ name: 'confirmed_at', type: 'timestamptz', nullable: true })
  confirmedAt?: Date;

  @Column({
    name: 'confirmed_by',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  confirmedBy?: string;

  @OneToMany(() => InventoryDocumentLine, (line) => line.inventoryDocument, {
    cascade: true,
  })
  lines?: InventoryDocumentLine[];
}
