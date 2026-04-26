import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';
import {
  PAYMENT_METHODS,
  REFERENCE_TYPES,
  SUPPORTED_CURRENCIES,
  TRANSACTION_DIRS,
  TRANSACTION_TYPES,
} from '../helpers/financial-transaction.enums';

export class CreateFinancialTransactionDto {
  @ApiProperty({ example: 12 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  financialAccountId: number;

  @ApiProperty({ enum: TRANSACTION_TYPES, example: 'KIRIM' })
  @IsString()
  @IsNotEmpty()
  @IsIn(TRANSACTION_TYPES)
  type: (typeof TRANSACTION_TYPES)[number];

  @ApiProperty({ enum: TRANSACTION_DIRS, example: 'DEBIT' })
  @IsString()
  @IsNotEmpty()
  @IsIn(TRANSACTION_DIRS)
  direction: (typeof TRANSACTION_DIRS)[number];

  @ApiProperty({ example: 1500000.5 })
  @Type(() => Number)
  @IsPositive()
  amount: number;

  @ApiProperty({ enum: SUPPORTED_CURRENCIES, example: 'UZS' })
  @IsString()
  @IsNotEmpty()
  @IsIn(SUPPORTED_CURRENCIES)
  currency: (typeof SUPPORTED_CURRENCIES)[number];

  @ApiPropertyOptional({
    example: 12350.25,
    description: 'Required for USD transactions',
  })
  @Type(() => Number)
  @IsOptional()
  @IsPositive()
  exchangeRate?: number;

  @ApiPropertyOptional({ enum: PAYMENT_METHODS, example: 'CASH_UZS' })
  @IsOptional()
  @IsString()
  @IsIn(PAYMENT_METHODS)
  paymentMethod?: (typeof PAYMENT_METHODS)[number];

  @ApiPropertyOptional({ example: 101 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  referenceId?: number;

  @ApiPropertyOptional({ enum: REFERENCE_TYPES, example: 'purchase_receipt' })
  @IsOptional()
  @IsString()
  @IsIn(REFERENCE_TYPES)
  referenceType?: (typeof REFERENCE_TYPES)[number];

  @ApiPropertyOptional({
    example: 3,
    description: 'Optional branch/warehouse context id',
  })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  branchId?: number;

  @ApiProperty({ example: '2026-02-26T10:30:00.000Z' })
  @Type(() => Date)
  @IsDate()
  transactionDate: Date;

  @ApiPropertyOptional({ example: 'Kirim #KRM-2026-0001 tasdiqlandi' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;
}
