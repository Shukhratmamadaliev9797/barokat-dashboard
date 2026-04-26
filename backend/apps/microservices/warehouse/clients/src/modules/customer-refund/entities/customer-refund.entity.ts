import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const CUSTOMER_REFUND_STATUSES = ['confirmed', 'cancelled'] as const;
export type CustomerRefundStatus = (typeof CUSTOMER_REFUND_STATUSES)[number];

export const CUSTOMER_REFUND_PAYMENT_TYPES = [
  'SOM',
  'DOLLAR',
  'KARTA',
] as const;
export type CustomerRefundPaymentType =
  (typeof CUSTOMER_REFUND_PAYMENT_TYPES)[number];

@Entity({ name: 'customer_refund' })
@Index('ux_customer_refund_doc_no_active', ['documentNumber'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_customer_refund_client_status', ['clientId', 'status'])
@Index('ix_customer_refund_active_created', ['isActive', 'createdAt'])
export class CustomerRefund extends Extender {
  @Column({ name: 'document_number', type: 'varchar', length: 40 })
  documentNumber: string;

  @Column({ name: 'client_id', type: 'integer' })
  clientId: number;

  @Column({
    name: 'warehouse_name',
    type: 'varchar',
    length: 120,
    default: "'Asosiy ombor'",
  })
  warehouseName: string;

  @Column({ name: 'payment_type', type: 'varchar', length: 20 })
  paymentType: CustomerRefundPaymentType;

  @Column({ name: 'refund_date', type: 'timestamptz' })
  refundDate: Date;

  @Column({ name: 'due_date', type: 'date', nullable: true })
  dueDate?: string;

  @Column({
    name: 'exchange_rate',
    type: 'numeric',
    precision: 12,
    scale: 4,
    nullable: true,
  })
  exchangeRate?: string;

  @Column({
    name: 'customer_amount',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: '0',
  })
  customerAmount: string;

  @Column({
    name: 'cash_amount',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: '0',
  })
  cashAmount: string;

  @Column({ type: 'varchar', length: 20, default: "'confirmed'" })
  status: CustomerRefundStatus;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({
    name: 'created_by_user',
    type: 'varchar',
    length: 120,
    nullable: true,
  })
  createdByUser?: string;
}
