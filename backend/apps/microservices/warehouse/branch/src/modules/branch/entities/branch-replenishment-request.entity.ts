import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const BRANCH_REPLENISHMENT_STATUSES = [
  'submitted',
  'approved',
  'rejected',
  'delivered',
  'fulfilled',
  'cancelled',
] as const;
export type BranchReplenishmentStatus =
  (typeof BRANCH_REPLENISHMENT_STATUSES)[number];
export const BRANCH_REPLENISHMENT_ORIGIN_TYPES = [
  'branch_request',
  'warehouse_direct_sale',
] as const;
export type BranchReplenishmentOriginType =
  (typeof BRANCH_REPLENISHMENT_ORIGIN_TYPES)[number];

@Entity({ name: 'branch_replenishment_request' })
@Index('ux_branch_replenishment_request_number_active', ['requestNumber'], {
  unique: true,
  where: `"deletedAt" IS NULL AND "isActive" = true`,
})
@Index('ix_branch_replenishment_branch_status', ['branchId', 'status'])
@Index('ix_branch_replenishment_active_created', ['isActive', 'createdAt'])
export class BranchReplenishmentRequest extends Extender {
  @Column({ name: 'request_number', type: 'varchar', length: 50 })
  requestNumber: string;

  @Column({ name: 'branch_id', type: 'integer' })
  branchId: number;

  @Column({ name: 'source_warehouse_id', type: 'integer' })
  sourceWarehouseId: number;

  @Column({ type: 'varchar', length: 20, default: 'submitted' })
  status: BranchReplenishmentStatus;

  @Column({
    name: 'origin_type',
    type: 'varchar',
    length: 30,
    default: 'branch_request',
  })
  originType: BranchReplenishmentOriginType;

  @Column({ name: 'requested_by_user_id', type: 'varchar', length: 255 })
  requestedByUserId: string;

  @Column({
    name: 'requested_by_branch_user_id',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  requestedByBranchUserId?: string;

  @Column({
    name: 'created_by_warehouse_user_id',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  createdByWarehouseUserId?: string;

  @Column({
    name: 'approved_by_user_id',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  approvedByUserId?: string;

  @Column({ name: 'requested_at', type: 'timestamptz' })
  requestedAt: Date;

  @Column({ name: 'approved_at', type: 'timestamptz', nullable: true })
  approvedAt?: Date;

  @Column({ name: 'fulfilled_at', type: 'timestamptz', nullable: true })
  fulfilledAt?: Date;

  @Column({ type: 'text', nullable: true })
  notes?: string;
}
