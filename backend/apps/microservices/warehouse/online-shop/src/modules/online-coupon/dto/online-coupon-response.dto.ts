import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ONLINE_COUPON_DISCOUNT_TYPES } from '../entities/online-coupon.entity';

export class OnlineCouponResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'WELCOME10' })
  code: string;

  @ApiProperty({ example: 'WELCOME10' })
  normalizedCode: string;

  @ApiPropertyOptional({ example: 'Yangi mijozlar uchun kupon', nullable: true })
  name?: string | null;

  @ApiProperty({ enum: ONLINE_COUPON_DISCOUNT_TYPES, example: 'percent' })
  discountType: string;

  @ApiProperty({ example: 10 })
  discountValue: number;

  @ApiPropertyOptional({ example: 50000, nullable: true })
  maxDiscountAmount?: number | null;

  @ApiPropertyOptional({ example: 100000, nullable: true })
  minOrderAmount?: number | null;

  @ApiPropertyOptional({ example: 100, nullable: true })
  usageLimit?: number | null;

  @ApiPropertyOptional({ example: 1, nullable: true })
  perClientLimit?: number | null;

  @ApiPropertyOptional({ example: '2026-04-12T00:00:00.000Z', nullable: true })
  startsAt?: string | null;

  @ApiPropertyOptional({ example: '2026-04-20T23:59:59.000Z', nullable: true })
  endsAt?: string | null;

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiProperty({ example: true })
  isActiveNow: boolean;

  @ApiProperty({ example: '2026-04-11T12:00:00.000Z' })
  createdAt: string;

  @ApiProperty({ example: '2026-04-11T12:00:00.000Z' })
  updatedAt: string;
}
