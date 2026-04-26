import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { SupplierReturn } from './supplier-return.entity';

@Entity({ name: 'supplier_return_line' })
@Index('ix_supplier_return_line_doc', ['supplierReturnId'])
@Index('ix_supplier_return_line_variant', ['bookVariantId'])
@Index('ix_supplier_return_line_active_created', ['isActive', 'createdAt'])
export class SupplierReturnLine extends Extender {
  @Column({ name: 'supplier_return_id', type: 'integer' })
  supplierReturnId: number;

  @Column({ name: 'book_variant_id', type: 'integer', nullable: true })
  bookVariantId?: number;

  @Column({ name: 'product_name', type: 'varchar', length: 400 })
  productName: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  unit?: string;

  @Column({ type: 'numeric', precision: 14, scale: 3, default: '0' })
  quantity: string;

  @Column({ type: 'numeric', precision: 14, scale: 2, default: '0' })
  price: string;

  @Column({ name: 'line_total', type: 'numeric', precision: 14, scale: 2, default: '0' })
  lineTotal: string;

  @ManyToOne(() => SupplierReturn, (document) => document.lines, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'supplier_return_id' })
  document?: SupplierReturn;
}

