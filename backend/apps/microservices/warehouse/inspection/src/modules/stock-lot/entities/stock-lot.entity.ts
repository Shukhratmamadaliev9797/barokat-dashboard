import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'stock_lot' })
@Index('ix_stock_lot_variant_received', ['bookVariantId', 'receivedAt'])
@Index('ix_stock_lot_active_created', ['isActive', 'createdAt'])
export class StockLot extends Extender {
  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({ type: 'integer' })
  quantity: number;

  @Column({ name: 'cost_price', type: 'numeric', precision: 12, scale: 2 })
  costPrice: string;

  @Column({
    name: 'supplier_price',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  supplierPrice?: string | null;

  @Column({ name: 'wholesale_price', type: 'numeric', precision: 12, scale: 2 })
  wholesalePrice: string;

  @Column({ name: 'sale_price', type: 'numeric', precision: 12, scale: 2 })
  salePrice: string;

  @Column({ name: 'retail_price', type: 'numeric', precision: 12, scale: 2 })
  retailPrice: string;

  @Column({ name: 'lot_number', type: 'varchar', length: 100, nullable: true })
  lotNumber?: string;

  @Column({ name: 'received_at', type: 'timestamptz' })
  receivedAt: Date;

  @Column({ name: 'supplier_id', type: 'integer', nullable: true })
  supplierId?: number;

  @Column({ name: 'purchase_receipt_id', type: 'integer', nullable: true })
  purchaseReceiptId?: number;
}
