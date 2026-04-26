import { Extender } from '@common/entities/base.entity';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  Index,
  OneToMany,
} from 'typeorm';
import { PurchaseReceiptLine } from './purchase-receipt-line.entity';
import type { PaymentMethod } from '../../financial-transaction/helpers/financial-transaction.enums';

export type PurchaseReceiptStatus = 'confirmed' | 'cancelled';
export const PURCHASE_RECEIPT_STATUSES = ['confirmed', 'cancelled'] as const;

// Keep legacy table mapping for backward compatibility. API/internal names are renamed.
@Entity({ name: 'purchase_receipt' })
@Index('ix_purchase_receipt_status', ['status'])
@Index('ix_purchase_receipt_supplier', ['supplierId'])
@Index('ix_purchase_receipt_received', ['receivedAt'])
export class PurchaseReceipt extends Extender {
  @Column({
    name: 'document_number',
    type: 'varchar',
    length: 50,
    unique: true,
  })
  documentNumber: string;

  @Column({ type: 'varchar', length: 20, default: 'confirmed' })
  status: PurchaseReceiptStatus;

  @Column({ name: 'supplier_id', type: 'integer', nullable: true })
  supplierId?: number;

  @Column({ name: 'warehouse_id', type: 'integer', default: 1 })
  warehouseId: number;

  @Column({ name: 'received_at', type: 'timestamptz' })
  receivedAt: Date;

  @Column({
    name: 'purchase_currency',
    type: 'varchar',
    length: 3,
    default: 'UZS',
  })
  purchaseCurrency: string;

  @Column({
    name: 'exchange_rate',
    type: 'numeric',
    precision: 12,
    scale: 4,
    nullable: true,
  })
  exchangeRate?: string;

  @Column({
    name: 'total_extra_cost',
    type: 'numeric',
    precision: 12,
    scale: 2,
    default: '0',
  })
  totalExtraCost: string;

  @Column({
    name: 'supplier_payment_amount',
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
  })
  supplierPaymentAmount?: string;

  @Column({
    name: 'supplier_payment_method',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  supplierPaymentMethod?: PaymentMethod;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ name: 'confirmed_at', type: 'timestamptz', nullable: true })
  confirmedAt?: Date;

  @Column({
    name: 'confirmed_by',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  confirmedBy?: string;

  @OneToMany(() => PurchaseReceiptLine, (line) => line.purchaseReceipt, {
    cascade: true,
  })
  lines?: PurchaseReceiptLine[];

  @BeforeInsert()
  @BeforeUpdate()
  normalizeStatus(): void {
    if (
      !PURCHASE_RECEIPT_STATUSES.includes(
        this.status as (typeof PURCHASE_RECEIPT_STATUSES)[number],
      )
    ) {
      this.status = 'confirmed';
    }
  }
}
