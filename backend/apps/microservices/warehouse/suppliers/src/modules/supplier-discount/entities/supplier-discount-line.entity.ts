import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { SupplierDiscount } from './supplier-discount.entity';

@Entity({ name: 'supplier_discount_line' })
@Index('ix_supplier_discount_line_doc', ['supplierDiscountId'])
@Index('ix_supplier_discount_line_variant', ['bookVariantId'])
@Index('ix_supplier_discount_line_active_created', ['isActive', 'createdAt'])
export class SupplierDiscountLine extends Extender {
  @Column({ name: 'supplier_discount_id', type: 'integer' })
  supplierDiscountId: number;

  @Column({ name: 'book_variant_id', type: 'integer', nullable: true })
  bookVariantId?: number;

  @Column({ name: 'product_name', type: 'varchar', length: 400 })
  productName: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  unit?: string;

  @Column({ type: 'numeric', precision: 14, scale: 3, default: '0' })
  quantity: string;

  @Column({ name: 'old_price', type: 'numeric', precision: 14, scale: 2, default: '0' })
  oldPrice: string;

  @Column({ name: 'new_price', type: 'numeric', precision: 14, scale: 2, default: '0' })
  newPrice: string;

  @Column({ name: 'old_line_total', type: 'numeric', precision: 14, scale: 2, default: '0' })
  oldLineTotal: string;

  @Column({ name: 'new_line_total', type: 'numeric', precision: 14, scale: 2, default: '0' })
  newLineTotal: string;

  @ManyToOne(() => SupplierDiscount, (document) => document.lines, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'supplier_discount_id' })
  document?: SupplierDiscount;
}
