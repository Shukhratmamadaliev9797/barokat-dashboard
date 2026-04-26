import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'branch_warehouse_transfer_line' })
@Index('ix_branch_warehouse_transfer_line_transfer', ['transferId'])
@Index('ix_branch_warehouse_transfer_line_variant', ['bookVariantId'])
@Index('ix_branch_warehouse_transfer_line_active_created', [
  'isActive',
  'createdAt',
])
export class BranchWarehouseTransferLine extends Extender {
  @Column({ name: 'transfer_id', type: 'integer' })
  transferId: number;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({ name: 'quantity', type: 'integer' })
  quantity: number;

  @Column({
    name: 'incoming_unit_price',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  incomingUnitPrice?: string | null;

  @Column({
    name: 'branch_sale_price',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  branchSalePrice?: string | null;

  @Column({
    name: 'branch_retail_price',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  branchRetailPrice?: string | null;

  @Column({
    name: 'line_total_incoming',
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
  })
  lineTotalIncoming?: string | null;
}
