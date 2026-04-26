import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { InventoryDocument } from './inventory-document.entity';

@Entity({ name: 'branch_inventory_document_line' })
@Index('ix_branch_inventory_document_line_document', ['inventoryDocumentId'])
@Index('ix_branch_inventory_document_line_variant', ['bookVariantId'])
export class InventoryDocumentLine extends Extender {
  @Column({ name: 'inventory_document_id', type: 'integer' })
  inventoryDocumentId: number;

  @ManyToOne(() => InventoryDocument, (doc) => doc.lines)
  @JoinColumn({ name: 'inventory_document_id' })
  inventoryDocument?: InventoryDocument;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({ name: 'sku', type: 'varchar', length: 100 })
  code: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'varchar', length: 40, nullable: true })
  unit?: string;

  @Column({ name: 'system_quantity', type: 'integer', default: 0 })
  systemQuantity: number;

  @Column({ name: 'counted_quantity', type: 'integer', default: 0 })
  countedQuantity: number;

  @Column({ name: 'difference_quantity', type: 'integer', default: 0 })
  differenceQuantity: number;

  @Column({
    name: 'unit_cost',
    type: 'numeric',
    precision: 12,
    scale: 2,
    default: '0',
  })
  unitCost: string;

  @Column({
    name: 'difference_amount',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: '0',
  })
  differenceAmount: string;
}
