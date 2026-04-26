import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const ONLINE_ORDER_STATUSES = [
  'created',
  'paid',
  'delivered',
  'failed',
  'cancelled',
  'returned',
] as const;

export type OnlineOrderStatus = (typeof ONLINE_ORDER_STATUSES)[number];
export const ONLINE_DELIVERY_TYPES = ['home', 'pickup'] as const;
export type OnlineDeliveryType = (typeof ONLINE_DELIVERY_TYPES)[number];

@Entity({ name: 'online_order' })
@Index('ux_online_order_number_active', ['orderNumber'], {
  unique: true,
  where: `"deletedAt" IS NULL AND "isActive" = true`,
})
@Index('ix_online_order_status_created', ['status', 'createdAt'])
@Index('ix_online_order_client_status', ['clientId', 'status'])
export class OnlineOrder extends Extender {
  @Column({ name: 'order_number', type: 'varchar', length: 50 })
  orderNumber: string;

  @Column({ name: 'client_id', type: 'integer', nullable: true })
  clientId?: number | null;

  @Column({ type: 'varchar', length: 30, default: 'created' })
  status: OnlineOrderStatus;

  @Column({ name: 'customer_name', type: 'varchar', length: 255 })
  customerName: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone?: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email?: string | null;

  @Column({ type: 'varchar', length: 150 })
  region: string;

  @Column({ type: 'varchar', length: 150 })
  district: string;

  @Column({ name: 'address_line', type: 'varchar', length: 500 })
  addressLine: string;

  @Column({
    name: 'apartment_office',
    type: 'varchar',
    length: 120,
    nullable: true,
  })
  apartmentOrOffice?: string | null;

  @Column({
    name: 'entrance',
    type: 'varchar',
    length: 120,
    nullable: true,
  })
  entrance?: string | null;

  @Column({
    name: 'floor',
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  floor?: string | null;

  @Column({
    name: 'intercom',
    type: 'varchar',
    length: 120,
    nullable: true,
  })
  intercom?: string | null;

  @Column({ name: 'courier_note', type: 'text', nullable: true })
  courierNote?: string | null;

  @Column({
    name: 'delivery_type',
    type: 'varchar',
    length: 20,
    default: 'home',
  })
  deliveryType: OnlineDeliveryType;

  @Column({
    name: 'pickup_point',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  pickupPoint?: string | null;

  @Column({ name: 'delivery_lat', type: 'double precision', nullable: true })
  deliveryLat?: number | null;

  @Column({ name: 'delivery_lng', type: 'double precision', nullable: true })
  deliveryLng?: number | null;

  @Column({ type: 'text', nullable: true })
  notes?: string | null;

  @Column({ type: 'numeric', precision: 14, scale: 2, default: 0 })
  subtotal: string;

  @Column({
    name: 'delivery_fee',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  deliveryFee: string;

  @Column({ type: 'numeric', precision: 14, scale: 2, default: 0 })
  total: string;

  @Column({
    name: 'total_before_coupon',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  totalBeforeCoupon: string;

  @Column({
    name: 'coupon_discount_amount',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  couponDiscountAmount: string;

  @Column({ name: 'coupon_id', type: 'integer', nullable: true })
  couponId?: number | null;

  @Column({ name: 'coupon_code', type: 'varchar', length: 64, nullable: true })
  couponCode?: string | null;

  @Column({
    name: 'coupon_discount_type',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  couponDiscountType?: string | null;

  @Column({
    name: 'coupon_discount_value',
    type: 'numeric',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  couponDiscountValue?: string | null;

  @Column({ type: 'varchar', length: 10, default: 'UZS' })
  currency: string;

  @Column({
    name: 'checked_by_user_id',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  checkedByUserId?: string | null;

  @Column({ name: 'checked_at', type: 'timestamptz', nullable: true })
  checkedAt?: Date | null;

  @Column({
    name: 'payment_provider',
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  paymentProvider?: string | null;

  @Column({
    name: 'payment_reference',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  paymentReference?: string | null;

  @Column({ name: 'paid_at', type: 'timestamptz', nullable: true })
  paidAt?: Date | null;

  @Column({ name: 'rejected_at', type: 'timestamptz', nullable: true })
  rejectedAt?: Date | null;

  @Column({ name: 'rejection_reason', type: 'text', nullable: true })
  rejectionReason?: string | null;
}
