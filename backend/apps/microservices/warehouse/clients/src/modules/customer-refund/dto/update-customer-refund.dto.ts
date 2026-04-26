import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';
import { CUSTOMER_REFUND_PAYMENT_TYPES } from '../entities/customer-refund.entity';

export class UpdateCustomerRefundDto {
  @ApiPropertyOptional({ example: 12 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  clientId?: number;

  @ApiPropertyOptional({ enum: CUSTOMER_REFUND_PAYMENT_TYPES, example: 'SOM' })
  @IsOptional()
  @IsString()
  @IsIn(CUSTOMER_REFUND_PAYMENT_TYPES)
  paymentType?: (typeof CUSTOMER_REFUND_PAYMENT_TYPES)[number];

  @ApiPropertyOptional({
    example: 120000,
    description: 'Xaridor hisobiga yoziladigan qarz summasi',
  })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @IsPositive()
  customerAmount?: number;

  @ApiPropertyOptional({
    example: 120000,
    description: "Do'kon tomonidan to'langan summa",
  })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @IsPositive()
  cashAmount?: number;

  @ApiPropertyOptional({ example: 'Asosiy ombor' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  warehouseName?: string;

  @ApiPropertyOptional({ example: '2026-03-14T12:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  refundDate?: string;

  @ApiPropertyOptional({ example: '2026-03-20' })
  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @ApiPropertyOptional({
    example: 12500,
    description: "Dollar to'lovi uchun kurs",
  })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @IsPositive()
  exchangeRate?: number;

  @ApiPropertyOptional({ example: 'Delivery fee uchun to‘landi' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;

  @ApiPropertyOptional({ example: 'admin' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  createdByUser?: string;
}
