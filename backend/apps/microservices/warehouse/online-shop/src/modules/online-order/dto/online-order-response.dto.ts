import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ONLINE_DELIVERY_TYPES,
  ONLINE_ORDER_STATUSES,
  type OnlineDeliveryType,
  type OnlineOrderStatus,
} from '../entities/online-order.entity';

export class OnlineOrderLineResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 10 })
  orderId: number;

  @ApiProperty({ example: 12 })
  bookVariantId: number;

  @ApiPropertyOptional({ example: 'Atomik odatlar' })
  titleSnapshot?: string | null;

  @ApiProperty({ example: 2 })
  quantity: number;

  @ApiProperty({ example: 70000 })
  originalUnitPrice: number;

  @ApiProperty({ example: 55000 })
  finalUnitPrice: number;

  @ApiPropertyOptional({ example: 10, nullable: true })
  discountId?: number | null;

  @ApiPropertyOptional({ example: 'percent', nullable: true })
  discountType?: string | null;

  @ApiPropertyOptional({ example: 20, nullable: true })
  discountValue?: number | null;

  @ApiProperty({ example: 15000 })
  discountAmountPerUnit: number;

  @ApiProperty({ example: 30000 })
  lineDiscountTotal: number;
}

export class OnlineOrderResponseDto {
  @ApiProperty({ example: 10 })
  id: number;

  @ApiProperty({ example: 'ON-2026-0001' })
  orderNumber: string;

  @ApiPropertyOptional({ example: 1, nullable: true })
  clientId?: number | null;

  @ApiProperty({ enum: ONLINE_ORDER_STATUSES, example: 'created' })
  status: OnlineOrderStatus;

  @ApiProperty({ example: 'Karimova Nodira' })
  customerName: string;

  @ApiPropertyOptional({ example: '+998941711438' })
  phone?: string | null;

  @ApiPropertyOptional({ example: 'client@example.com' })
  email?: string | null;

  @ApiProperty({ example: 'Namangan viloyati' })
  region: string;

  @ApiProperty({ example: 'Uychi tumani' })
  district: string;

  @ApiProperty({ example: 'Birlashgan MFY, D109' })
  addressLine: string;

  @ApiPropertyOptional({ example: '12-xonadon', nullable: true })
  apartmentOrOffice?: string | null;

  @ApiPropertyOptional({ example: "3-yo'lak", nullable: true })
  entrance?: string | null;

  @ApiPropertyOptional({ example: '5-qavat', nullable: true })
  floor?: string | null;

  @ApiPropertyOptional({ example: '45K', nullable: true })
  intercom?: string | null;

  @ApiPropertyOptional({ example: "Qo'ng'iroq qilib chiqilsin", nullable: true })
  courierNote?: string | null;

  @ApiProperty({ enum: ONLINE_DELIVERY_TYPES, example: 'home' })
  deliveryType: OnlineDeliveryType;

  @ApiPropertyOptional({
    example: "Toshkent shahri, Chilonzor tumani, Bunyodkor ko'chasi 12",
  })
  pickupPoint?: string | null;

  @ApiPropertyOptional({ example: 41.076024, nullable: true })
  deliveryLat?: number | null;

  @ApiPropertyOptional({ example: 71.973724, nullable: true })
  deliveryLng?: number | null;

  @ApiPropertyOptional({ example: 'Qo`ng`iroq qilib keling' })
  notes?: string | null;

  @ApiProperty({ example: 110000 })
  subtotal: number;

  @ApiProperty({ example: 25000 })
  deliveryFee: number;

  @ApiProperty({ example: 135000 })
  total: number;

  @ApiProperty({ example: 160000 })
  totalBeforeCoupon: number;

  @ApiProperty({ example: 25000 })
  couponDiscountAmount: number;

  @ApiPropertyOptional({ example: 3, nullable: true })
  couponId?: number | null;

  @ApiPropertyOptional({ example: 'WELCOME10', nullable: true })
  couponCode?: string | null;

  @ApiPropertyOptional({ example: 'percent', nullable: true })
  couponDiscountType?: string | null;

  @ApiPropertyOptional({ example: 10, nullable: true })
  couponDiscountValue?: number | null;

  @ApiProperty({ example: 'UZS' })
  currency: string;

  @ApiPropertyOptional({ example: 'click' })
  paymentProvider?: string | null;

  @ApiPropertyOptional({ example: 'TXN-123456' })
  paymentReference?: string | null;

  @ApiPropertyOptional()
  checkedAt?: Date | null;

  @ApiPropertyOptional()
  paidAt?: Date | null;

  @ApiPropertyOptional()
  rejectedAt?: Date | null;

  @ApiPropertyOptional({ example: 'Mahsulot zaxirada yo`q' })
  rejectionReason?: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ type: () => OnlineOrderLineResponseDto, isArray: true })
  lines: OnlineOrderLineResponseDto[];
}
