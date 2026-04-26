import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const BRANCH_INVENTORY_TYPES = ['sale', 'transfer'] as const;
export type BranchInventoryType = (typeof BRANCH_INVENTORY_TYPES)[number];

@Entity({ name: 'branch_inventory' })
@Index(
  'ux_branch_inventory_branch_variant_type_price_active',
  ['branchId', 'bookVariantId', 'inventoryType', 'warehousePurchasePrice'],
  {
    unique: true,
    where: `"deletedAt" IS NULL AND "isActive" = true`,
  },
)
@Index('ix_branch_inventory_branch', ['branchId'])
@Index('ix_branch_inventory_variant', ['bookVariantId'])
@Index('ix_branch_inventory_type', ['inventoryType'])
@Index('ix_branch_inventory_active_created', ['isActive', 'createdAt'])
export class BranchInventory extends Extender {
  @Column({ name: 'branch_id', type: 'integer' })
  branchId: number;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({
    name: 'inventory_type',
    type: 'varchar',
    length: 20,
    default: 'sale',
  })
  inventoryType: BranchInventoryType;

  @Column({ name: 'on_hand_quantity', type: 'integer', default: 0 })
  onHandQuantity: number;

  @Column({ name: 'reserved_quantity', type: 'integer', default: 0 })
  reservedQuantity: number;

  @Column({
    name: 'warehouse_purchase_price',
    type: 'numeric',
    precision: 12,
    scale: 2,
    default: '0',
  })
  warehousePurchasePrice: string;

  @Column({
    name: 'selling_price',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  sellingPrice?: string | null;

  @Column({
    name: 'sale_price',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  salePrice?: string | null;

  @Column({
    name: 'retail_price',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  retailPrice?: string | null;

  @Column({ name: 'last_movement_at', type: 'timestamptz', nullable: true })
  lastMovementAt?: Date;
}
