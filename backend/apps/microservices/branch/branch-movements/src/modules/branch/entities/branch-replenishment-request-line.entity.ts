import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'branch_replenishment_request_line' })
@Index('ix_branch_replenishment_line_request', ['requestId'])
@Index('ix_branch_replenishment_line_variant', ['bookVariantId'])
@Index('ix_branch_replenishment_line_active_created', ['isActive', 'createdAt'])
export class BranchReplenishmentRequestLine extends Extender {
  @Column({ name: 'request_id', type: 'integer' })
  requestId: number;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({ name: 'requested_quantity', type: 'integer' })
  requestedQuantity: number;

  @Column({ name: 'approved_quantity', type: 'integer', nullable: true })
  approvedQuantity?: number;

  @Column({ name: 'fulfilled_quantity', type: 'integer', nullable: true })
  fulfilledQuantity?: number;

  @Column({
    name: 'warehouse_unit_cost',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  warehouseUnitCost?: string | null;

  @Column({
    name: 'transfer_unit_price',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  transferUnitPrice?: string | null;

  @Column({
    name: 'branch_sale_unit_price',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  branchSaleUnitPrice?: string | null;

  @Column({
    name: 'transfer_profit_per_unit',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  transferProfitPerUnit?: string | null;

  @Column({
    name: 'transfer_profit_total',
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
  })
  transferProfitTotal?: string | null;
}
