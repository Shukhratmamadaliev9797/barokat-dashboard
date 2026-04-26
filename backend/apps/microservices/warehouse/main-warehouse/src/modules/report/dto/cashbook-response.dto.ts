import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  PAYMENT_METHODS,
  REFERENCE_TYPES,
  SUPPORTED_CURRENCIES,
  TRANSACTION_DIRS,
  TRANSACTION_TYPES,
} from '../../financial-transaction/helpers/financial-transaction.enums';
import type {
  CashbookPage,
  CashbookRow,
} from '../../financial-transaction/services/financial-transaction.service';

export class CashbookRowResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 12 })
  financialAccountId: number;

  @ApiProperty({ enum: TRANSACTION_TYPES, example: 'SUPPLIER_PAYMENT' })
  type: string;

  @ApiProperty({ enum: TRANSACTION_DIRS, example: 'CREDIT' })
  direction: string;

  @ApiProperty({ enum: SUPPORTED_CURRENCIES, example: 'UZS' })
  currency: string;

  @ApiPropertyOptional({
    enum: PAYMENT_METHODS,
    example: 'CASH_UZS',
    nullable: true,
  })
  paymentMethod: string | null;

  @ApiProperty({ example: 500000 })
  amount: number;

  @ApiProperty({ example: 500000 })
  amountInUzs: number;

  @ApiProperty({ example: '2026-02-26T10:30:00.000Z' })
  transactionDate: Date;

  @ApiPropertyOptional({
    enum: REFERENCE_TYPES,
    example: 'supplier_payment',
    nullable: true,
  })
  referenceType: string | null;

  @ApiPropertyOptional({ example: 101, nullable: true })
  referenceId: number | null;

  @ApiPropertyOptional({ example: 'Hilol Trade', nullable: true })
  partyName: string | null;

  @ApiPropertyOptional({ example: 'supplier', nullable: true })
  ownerType: string | null;

  @ApiPropertyOptional({ example: 'Mebelchi ustaga', nullable: true })
  cashFlowAction: string | null;

  @ApiPropertyOptional({
    example: 'Supplier payment #SP-2026-0001',
    nullable: true,
  })
  notes: string | null;
}

export class CashbookPageResponseDto {
  @ApiProperty({ example: 42 })
  count: number;

  @ApiProperty({ type: () => CashbookRowResponseDto, isArray: true })
  results: CashbookRowResponseDto[];

  @ApiProperty({ example: 3 })
  totalPages: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 50 })
  limit: number;
}

export function toCashbookPageResponse(
  page: CashbookPage,
): CashbookPageResponseDto {
  return {
    count: page.count,
    results: page.results.map(toCashbookRowResponse),
    totalPages: page.totalPages,
    page: page.page,
    limit: page.limit,
  };
}

function toCashbookRowResponse(row: CashbookRow): CashbookRowResponseDto {
  return {
    id: row.id,
    financialAccountId: row.financialAccountId,
    type: row.type,
    direction: row.direction,
    currency: row.currency,
    paymentMethod: row.paymentMethod,
    amount: row.amount,
    amountInUzs: row.amountInUzs,
    transactionDate: row.transactionDate,
    referenceType: row.referenceType,
    referenceId: row.referenceId,
    partyName: row.partyName,
    ownerType: row.ownerType,
    cashFlowAction: row.cashFlowAction ?? null,
    notes: row.notes,
  };
}
