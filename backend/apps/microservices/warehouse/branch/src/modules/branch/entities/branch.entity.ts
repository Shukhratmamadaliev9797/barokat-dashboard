import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const BRANCH_STATUSES = ['active', 'inactive', 'archived'] as const;
export type BranchStatus = (typeof BRANCH_STATUSES)[number];

@Entity({ name: 'branch' })
@Index('ux_branch_name_active', ['name'], {
  unique: true,
  where: `"deletedAt" IS NULL AND "isActive" = true`,
})
@Index('ux_branch_document_active', ['branchDocument'], {
  unique: true,
  where: `"deletedAt" IS NULL AND "isActive" = true`,
})
@Index('ix_branch_active_created', ['isActive', 'createdAt'])
export class Branch extends Extender {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ name: 'branch_document', type: 'varchar', length: 40 })
  branchDocument: string;

  @Column({ type: 'varchar', length: 20, default: 'active' })
  status: BranchStatus;

  @Column({ name: 'phone_number', type: 'varchar', length: 50, nullable: true })
  phoneNumber?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email?: string;
  @Column({ name: 'address_line_1', type: 'varchar', length: 255 })
  addressLine1: string;
  @Column({ type: 'varchar', length: 100, nullable: true })
  city?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  region?: string;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ name: 'archived_at', type: 'timestamptz', nullable: true })
  archivedAt?: Date | null;

  @Column({ name: 'archived_by', type: 'varchar', length: 255, nullable: true })
  archivedBy?: string | null;

  @Column({ name: 'archive_reason', type: 'text', nullable: true })
  archiveReason?: string | null;
}
