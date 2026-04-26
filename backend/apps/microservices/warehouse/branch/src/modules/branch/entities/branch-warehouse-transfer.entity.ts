import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const BRANCH_WAREHOUSE_TRANSFER_STATUSES = [
  'transferred',
  'delivered',
  'cancelled',
] as const;

export type BranchWarehouseTransferStatus =
  (typeof BRANCH_WAREHOUSE_TRANSFER_STATUSES)[number];

@Entity({ name: 'branch_warehouse_transfer' })
@Index('ux_branch_warehouse_transfer_number_active', ['transferNumber'], {
  unique: true,
  where: `"deletedAt" IS NULL AND "isActive" = true`,
})
@Index('ix_branch_warehouse_transfer_branch_status', ['branchId', 'status'])
@Index('ix_branch_warehouse_transfer_active_created', ['isActive', 'createdAt'])
export class BranchWarehouseTransfer extends Extender {
  @Column({ name: 'transfer_number', type: 'varchar', length: 50 })
  transferNumber: string;

  @Column({ name: 'branch_id', type: 'integer' })
  branchId: number;

  @Column({ name: 'source_warehouse_id', type: 'integer' })
  sourceWarehouseId: number;

  @Column({ type: 'varchar', length: 20, default: 'transferred' })
  status: BranchWarehouseTransferStatus;

  @Column({ name: 'created_by_user_id', type: 'varchar', length: 255 })
  createdByUserId: string;

  @Column({ name: 'created_at_workflow', type: 'timestamptz' })
  createdAtWorkflow: Date;

  @Column({ type: 'text', nullable: true })
  notes?: string;
}
