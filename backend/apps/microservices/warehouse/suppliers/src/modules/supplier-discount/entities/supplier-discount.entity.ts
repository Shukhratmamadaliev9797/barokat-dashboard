import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { SupplierDiscountLine } from './supplier-discount-line.entity';

export const SUPPLIER_DISCOUNT_STATUSES = ['confirmed', 'cancelled'] as const;
export type SupplierDiscountStatus = (typeof SUPPLIER_DISCOUNT_STATUSES)[number];

@Entity({ name: 'supplier_discount' })
@Index('ux_supplier_discount_doc_no_active', ['documentNumber'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_supplier_discount_supplier_status', ['supplierId', 'status'])
@Index('ix_supplier_discount_receipt', ['purchaseReceiptId'])
@Index('ix_supplier_discount_active_created', ['isActive', 'createdAt'])
export class SupplierDiscount extends Extender {
  @Column({ name: 'document_number', type: 'varchar', length: 40 })
  documentNumber: string;

  @Column({ name: 'supplier_id', type: 'integer' })
  supplierId: number;

  @Column({ name: 'purchase_receipt_id', type: 'integer' })
  purchaseReceiptId: number;

  @Column({ name: 'warehouse_name', type: 'varchar', length: 120, default: "'Asosiy ombor'" })
  warehouseName: string;

  @Column({ name: 'discount_date', type: 'timestamptz' })
  discountDate: Date;

  @Column({ name: 'purchase_currency', type: 'varchar', length: 10, default: "'UZS'" })
  purchaseCurrency: string;

  @Column({ name: 'exchange_rate', type: 'numeric', precision: 12, scale: 4, nullable: true })
  exchangeRate?: string;

  @Column({ name: 'discount_percent', type: 'numeric', precision: 7, scale: 3, default: '0' })
  discountPercent: string;

  @Column({ name: 'old_total_amount', type: 'numeric', precision: 14, scale: 2, default: '0' })
  oldTotalAmount: string;

  @Column({ name: 'new_total_amount', type: 'numeric', precision: 14, scale: 2, default: '0' })
  newTotalAmount: string;

  @Column({ name: 'discount_amount', type: 'numeric', precision: 14, scale: 2, default: '0' })
  discountAmount: string;

  @Column({ type: 'varchar', length: 20, default: "'confirmed'" })
  status: SupplierDiscountStatus;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ name: 'confirmed_at', type: 'timestamptz', nullable: true })
  confirmedAt?: Date;

  @Column({ name: 'confirmed_by', type: 'varchar', length: 120, nullable: true })
  confirmedBy?: string;

  @OneToMany(() => SupplierDiscountLine, (line) => line.document)
  lines?: SupplierDiscountLine[];
}
