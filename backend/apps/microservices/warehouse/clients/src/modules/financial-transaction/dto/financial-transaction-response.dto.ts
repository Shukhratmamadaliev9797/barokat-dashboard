import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  PAYMENT_METHODS,
  REFERENCE_TYPES,
  SUPPORTED_CURRENCIES,
  TRANSACTION_DIRS,
  TRANSACTION_TYPES,
} from '../helpers/financial-transaction.enums';

export class FinancialTransactionResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 12 })
  financialAccountId: number;

  @ApiProperty({ enum: TRANSACTION_TYPES, example: 'KIRIM' })
  type: (typeof TRANSACTION_TYPES)[number];

  @ApiProperty({ enum: TRANSACTION_DIRS, example: 'DEBIT' })
  direction: (typeof TRANSACTION_DIRS)[number];

  @ApiProperty({ example: 1500000.5 })
  amount: number;

  @ApiProperty({ enum: SUPPORTED_CURRENCIES, example: 'UZS' })
  currency: (typeof SUPPORTED_CURRENCIES)[number];

  @ApiProperty({ example: 1 })
  exchangeRate: number;

  @ApiProperty({ example: 1500000.5 })
  amountInUzs: number;

  @ApiPropertyOptional({
    enum: PAYMENT_METHODS,
    example: 'CASH_UZS',
    nullable: true,
  })
  paymentMethod?: (typeof PAYMENT_METHODS)[number] | null;

  @ApiPropertyOptional({ example: 101, nullable: true })
  referenceId?: number | null;

  @ApiPropertyOptional({
    enum: REFERENCE_TYPES,
    example: 'purchase_receipt',
    nullable: true,
  })
  referenceType?: (typeof REFERENCE_TYPES)[number] | null;

  @ApiPropertyOptional({ example: 3, nullable: true })
  branchId?: number | null;

  @ApiProperty({ example: '2026-02-26T10:30:00.000Z' })
  transactionDate: Date;

  @ApiPropertyOptional({
    example: 'Kirim #KRM-2026-0001 tasdiqlandi',
    nullable: true,
  })
  notes?: string | null;

  @ApiProperty({ example: '2026-02-26T10:31:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-26T10:31:00.000Z' })
  updatedAt: Date;
}

export class FinancialTransactionListResponseDto {
  @ApiProperty({ example: 42 })
  count: number;

  @ApiProperty({ type: () => FinancialTransactionResponseDto, isArray: true })
  results: FinancialTransactionResponseDto[];

  @ApiProperty({ example: 3 })
  totalPages: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 20 })
  limit: number;
}
