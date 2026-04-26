import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { SupplierReturnLine } from './supplier-return-line.entity';

export const SUPPLIER_RETURN_STATUSES = ['confirmed'] as const;
export type SupplierReturnStatus = (typeof SUPPLIER_RETURN_STATUSES)[number];

export const SUPPLIER_RETURN_PAYMENT_TYPES = ['SOM', 'DOLLAR', 'KARTA'] as const;
export type SupplierReturnPaymentType = (typeof SUPPLIER_RETURN_PAYMENT_TYPES)[number];

@Entity({ name: 'supplier_return' })
@Index('ux_supplier_return_doc_no_active', ['documentNumber'], { unique: true, where: '"isActive" = true' })
@Index('ix_supplier_return_supplier_status', ['supplierId', 'status'])
@Index('ix_supplier_return_active_created', ['isActive', 'createdAt'])
export class SupplierReturn extends Extender {
  @Column({ name: 'document_number', type: 'varchar', length: 40 })
  documentNumber: string;

  @Column({ name: 'supplier_id', type: 'integer' })
  supplierId: number;

  @Column({ name: 'warehouse_name', type: 'varchar', length: 120, default: "'Asosiy ombor'" })
  warehouseName: string;

  @Column({ name: 'payment_type', type: 'varchar', length: 20 })
  paymentType: SupplierReturnPaymentType;

  @Column({ name: 'return_date', type: 'timestamptz' })
  returnDate: Date;

  @Column({ name: 'exchange_rate', type: 'numeric', precision: 12, scale: 4, nullable: true })
  exchangeRate?: string;

  @Column({ type: 'varchar', length: 20, default: "'confirmed'" })
  status: SupplierReturnStatus;

  @Column({ name: 'total_amount', type: 'numeric', precision: 14, scale: 2, default: '0' })
  totalAmount: string;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ name: 'confirmed_at', type: 'timestamptz', nullable: true })
  confirmedAt?: Date;

  @Column({ name: 'confirmed_by', type: 'varchar', length: 120, nullable: true })
  confirmedBy?: string;

  @OneToMany(() => SupplierReturnLine, (line) => line.document)
  lines?: SupplierReturnLine[];
}
