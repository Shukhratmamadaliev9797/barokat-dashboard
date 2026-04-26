import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { PurchaseReceipt } from './purchase-receipt.entity';

@Entity({ name: 'purchase_receipt_line' })
@Index('ix_purchase_receipt_line_receipt', ['purchaseReceiptId'])
@Index('ix_purchase_receipt_line_variant', ['bookVariantId'])
export class PurchaseReceiptLine extends Extender {
  @Column({ name: 'purchase_receipt_id', type: 'integer' })
  purchaseReceiptId: number;

  @ManyToOne(() => PurchaseReceipt, (receipt) => receipt.lines)
  @JoinColumn({ name: 'purchase_receipt_id' })
  purchaseReceipt?: PurchaseReceipt;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({ name: 'lot_number', type: 'varchar', length: 100, nullable: true })
  lotNumber?: string;

  @Column({ type: 'integer' })
  quantity: number;

  @Column({ name: 'purchase_currency', type: 'varchar', length: 3 })
  purchaseCurrency: string;

  @Column({
    name: 'exchange_rate',
    type: 'numeric',
    precision: 12,
    scale: 4,
    nullable: true,
  })
  exchangeRate?: string;

  @Column({ name: 'supplier_price', type: 'numeric', precision: 12, scale: 2 })
  supplierPrice: string;

  @Column({
    name: 'extra_cost_per_unit',
    type: 'numeric',
    precision: 12,
    scale: 2,
    default: '0',
  })
  extraCostPerUnit: string;

  @Column({ name: 'incoming_price', type: 'numeric', precision: 12, scale: 2 })
  incomingPrice: string;

  @Column({
    name: 'wholesale_percent',
    type: 'numeric',
    precision: 7,
    scale: 4,
    default: '0',
  })
  wholesalePercent: string;

  @Column({ name: 'wholesale_price', type: 'numeric', precision: 12, scale: 2 })
  wholesalePrice: string;

  @Column({ name: 'sale_price', type: 'numeric', precision: 12, scale: 2 })
  salePrice: string;

  @Column({ name: 'retail_price', type: 'numeric', precision: 12, scale: 2 })
  retailPrice: string;

  @Column({ name: 'print_label', type: 'boolean', default: true })
  printLabel: boolean;
}
