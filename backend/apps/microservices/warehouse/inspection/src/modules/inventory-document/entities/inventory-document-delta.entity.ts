import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { InventoryDocument } from './inventory-document.entity';
import { InventoryDocumentLine } from './inventory-document-line.entity';

@Entity({ name: 'inventory_document_delta' })
@Index('ix_inventory_document_delta_doc_line', [
  'inventoryDocumentId',
  'inventoryDocumentLineId',
])
@Index('ix_inventory_document_delta_doc_moved', ['inventoryDocumentId', 'movedAt'])
@Index('ix_inventory_document_delta_variant_moved', [
  'warehouseId',
  'bookVariantId',
  'movedAt',
])
@Index('uq_inventory_document_delta_doc_movement_line', [
  'inventoryDocumentId',
  'stockMovementId',
  'inventoryDocumentLineId',
], { unique: true })
export class InventoryDocumentDelta extends Extender {
  @Column({ name: 'inventory_document_id', type: 'integer' })
  inventoryDocumentId: number;

  @ManyToOne(() => InventoryDocument)
  @JoinColumn({ name: 'inventory_document_id' })
  inventoryDocument?: InventoryDocument;

  @Column({ name: 'inventory_document_line_id', type: 'integer' })
  inventoryDocumentLineId: number;

  @ManyToOne(() => InventoryDocumentLine)
  @JoinColumn({ name: 'inventory_document_line_id' })
  inventoryDocumentLine?: InventoryDocumentLine;

  @Column({ name: 'stock_movement_id', type: 'integer' })
  stockMovementId: number;

  @Column({ name: 'warehouse_id', type: 'integer' })
  warehouseId: number;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({ name: 'delta_quantity', type: 'numeric', precision: 14, scale: 3 })
  deltaQuantity: string;

  @Column({ name: 'movement_direction', type: 'varchar', length: 8 })
  movementDirection: string;

  @Column({ name: 'movement_source_type', type: 'varchar', length: 40, nullable: true })
  movementSourceType?: string;

  @Column({ name: 'movement_source_id', type: 'integer', nullable: true })
  movementSourceId?: number;

  @Column({ name: 'moved_at', type: 'timestamptz' })
  movedAt: Date;

  @Column({ type: 'text', nullable: true })
  note?: string;
}
