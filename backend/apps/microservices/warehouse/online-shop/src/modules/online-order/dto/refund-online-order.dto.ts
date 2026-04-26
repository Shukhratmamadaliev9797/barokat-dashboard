import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';
import {
  ONLINE_ORDER_REFUND_STATUSES,
  type OnlineOrderRefundStatus,
} from '../entities/online-order-refund.entity';

export class RequestOnlineOrderRefundDto {
  @ApiPropertyOptional({ example: 120000 })
  @Type(() => Number)
  @IsOptional()
  @IsPositive()
  amount?: number;

  @ApiPropertyOptional({ example: "Mijoz qaytarishni so'radi" })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  reason?: string;
}

export class ProcessOnlineOrderRefundDto {
  @ApiPropertyOptional({ example: 'click' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  provider?: string;

  @ApiPropertyOptional({
    example: false,
    description: "Demo/test uchun refund muvaffaqiyatsizligini sun'iy yoqish",
  })
  @IsOptional()
  @IsBoolean()
  simulateFailure?: boolean;

  @ApiPropertyOptional({
    enum: ONLINE_ORDER_REFUND_STATUSES,
    example: 'approved',
    description:
      "Yangi holat: requested -> approved -> received -> paid yoki istalgan bosqichdan cancelled",
  })
  @IsOptional()
  @IsString()
  @IsIn(ONLINE_ORDER_REFUND_STATUSES as readonly string[])
  targetStatus?: OnlineOrderRefundStatus;
}

export class RequestPublicOnlineOrderRefundDto extends RequestOnlineOrderRefundDto {
  @ApiPropertyOptional({ example: 11 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  clientId?: number;

  @ApiPropertyOptional({ example: '+998901234567' })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  phone?: string;

  @ApiPropertyOptional({ example: 'customer@example.com' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  email?: string;
}

export class PublicOnlineOrderRefundIdentityDto {
  @ApiPropertyOptional({ example: 11 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  clientId?: number;

  @ApiPropertyOptional({ example: '+998901234567' })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  phone?: string;

  @ApiPropertyOptional({ example: 'customer@example.com' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  email?: string;
}

export class OnlineOrderRefundResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 10 })
  orderId: number;

  @ApiProperty({ example: 120000 })
  amount: number;

  @ApiProperty({ enum: ONLINE_ORDER_REFUND_STATUSES, example: 'requested' })
  status: OnlineOrderRefundStatus;

  @ApiPropertyOptional({ example: 'click' })
  provider?: string | null;

  @ApiPropertyOptional({ example: 'TXN-123456' })
  paymentReference?: string | null;

  @ApiPropertyOptional({ example: 'RFD-2026-0001' })
  providerRefundReference?: string | null;

  @ApiPropertyOptional({ example: "Mijoz qaytarishni so'radi" })
  reason?: string | null;

  @ApiPropertyOptional()
  processedAt?: Date | null;

  @ApiPropertyOptional()
  failedAt?: Date | null;

  @ApiPropertyOptional({ example: 'Provider timeout' })
  failureReason?: string | null;

  @ApiProperty()
  createdAt: Date;
}
