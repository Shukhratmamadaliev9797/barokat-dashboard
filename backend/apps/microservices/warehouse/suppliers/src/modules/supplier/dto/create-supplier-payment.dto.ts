import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDateString, IsIn, IsNotEmpty, IsOptional, IsPositive, IsString, MaxLength } from 'class-validator';
import {
  PAYMENT_METHODS,
  SUPPORTED_CURRENCIES,
  TRANSACTION_DIRS,
} from '../../financial-transaction/helpers/financial-transaction.enums';

export class CreateSupplierPaymentDto {
  @ApiProperty({ example: 1500000.5 })
  @Type(() => Number)
  @IsPositive()
  amount: number;

  @ApiProperty({ enum: SUPPORTED_CURRENCIES, example: 'UZS' })
  @IsString()
  @IsNotEmpty()
  @IsIn(SUPPORTED_CURRENCIES)
  currency: (typeof SUPPORTED_CURRENCIES)[number];

  @ApiPropertyOptional({ example: 12650, description: 'Required for USD payments' })
  @Type(() => Number)
  @IsOptional()
  @IsPositive()
  exchangeRate?: number;

  @ApiProperty({ enum: PAYMENT_METHODS, example: 'TRANSFER' })
  @IsString()
  @IsNotEmpty()
  @IsIn(PAYMENT_METHODS)
  paymentMethod: (typeof PAYMENT_METHODS)[number];

  @ApiPropertyOptional({ example: 'Ta`minotchiga qisman to`lov' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;

  @ApiPropertyOptional({ example: '2026-03-02T10:30:00.000Z' })
  @IsOptional()
  @IsDateString()
  transactionDate?: string;

  @ApiPropertyOptional({ enum: TRANSACTION_DIRS, example: 'CREDIT', default: 'CREDIT' })
  @IsOptional()
  @IsString()
  @IsIn(TRANSACTION_DIRS)
  direction?: (typeof TRANSACTION_DIRS)[number];
}
