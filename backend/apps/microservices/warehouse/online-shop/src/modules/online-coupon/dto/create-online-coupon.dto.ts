import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import {
  ONLINE_COUPON_DISCOUNT_TYPES,
  type OnlineCouponDiscountType,
} from '../entities/online-coupon.entity';

export class CreateOnlineCouponDto {
  @ApiProperty({ example: 'WELCOME10' })
  @IsString()
  @MaxLength(64)
  code: string;

  @ApiPropertyOptional({ example: 'Yangi mijozlar uchun kupon' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;

  @ApiProperty({ enum: ONLINE_COUPON_DISCOUNT_TYPES, example: 'percent' })
  @IsIn(ONLINE_COUPON_DISCOUNT_TYPES)
  discountType: OnlineCouponDiscountType;

  @ApiProperty({ example: 10, description: 'Foiz yoki summa qiymati' })
  @Type(() => Number)
  @IsNumber()
  @Min(0.01)
  discountValue: number;

  @ApiPropertyOptional({ example: 50000, description: 'Foizli kupon uchun max chegirma' })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @Min(0.01)
  maxDiscountAmount?: number;

  @ApiPropertyOptional({ example: 100000, description: 'Minimal buyurtma summasi' })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @Min(0)
  minOrderAmount?: number;

  @ApiPropertyOptional({ example: 100, description: 'Umumiy ishlatish limiti' })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  usageLimit?: number;

  @ApiPropertyOptional({ example: 1, description: 'Bitta mijoz uchun limit' })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  perClientLimit?: number;

  @ApiPropertyOptional({ example: '2026-04-12T00:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  startsAt?: string;

  @ApiPropertyOptional({ example: '2026-04-20T23:59:59.000Z' })
  @IsOptional()
  @IsDateString()
  endsAt?: string;

  @ApiPropertyOptional({ example: true, default: true })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === true || value === 'true') return true;
    if (value === false || value === 'false') return false;
    return undefined;
  })
  isActive?: boolean;
}
