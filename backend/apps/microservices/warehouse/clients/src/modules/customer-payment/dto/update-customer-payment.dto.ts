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
import { CUSTOMER_PAYMENT_TYPES } from '../entities/customer-payment.entity';

export class UpdateCustomerPaymentDto {
  @ApiPropertyOptional({ example: 12 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  clientId?: number;

  @ApiPropertyOptional({ enum: CUSTOMER_PAYMENT_TYPES, example: 'SOM' })
  @IsOptional()
  @IsString()
  @IsIn(CUSTOMER_PAYMENT_TYPES)
  paymentType?: (typeof CUSTOMER_PAYMENT_TYPES)[number];

  @ApiPropertyOptional({ example: 120000, description: "Xaridor to'layotgan summa" })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @IsPositive()
  customerAmount?: number;

  @ApiPropertyOptional({
    example: 120000,
    description: 'Kassa qabul qilgan summa',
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
  paymentDate?: string;

  @ApiPropertyOptional({
    example: 12500,
    description: "Dollar to'lovi uchun kurs",
  })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @IsPositive()
  exchangeRate?: number;

  @ApiPropertyOptional({ example: 'Qarz uchun to`lov' })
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

