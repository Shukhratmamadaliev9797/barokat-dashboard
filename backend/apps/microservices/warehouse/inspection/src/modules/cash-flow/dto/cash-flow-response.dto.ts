import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  PAYMENT_METHODS,
  SUPPORTED_CURRENCIES,
} from '../../financial-transaction/helpers/financial-transaction.enums';
import {
  CASH_FLOW_LINE_FLOW_TYPES,
  CASH_FLOW_STATUSES,
} from '../helpers/cash-flow.enums';

export class CashFlowLineResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Naqd tushum' })
  action: string;

  @ApiProperty({ enum: PAYMENT_METHODS, example: 'CASH_UZS' })
  paymentMethod: (typeof PAYMENT_METHODS)[number];

  @ApiProperty({ enum: CASH_FLOW_LINE_FLOW_TYPES, example: 'KIRIM' })
  flowType: (typeof CASH_FLOW_LINE_FLOW_TYPES)[number];

  @ApiProperty({ example: '1500000.00' })
  amount: string;

  @ApiProperty({ enum: SUPPORTED_CURRENCIES, example: 'UZS' })
  currency: (typeof SUPPORTED_CURRENCIES)[number];

  @ApiProperty({ example: '1.0000' })
  exchangeRate: string;

  @ApiProperty({ example: '1500000.00' })
  amountInUzs: string;

  @ApiPropertyOptional({ example: "Qo'shimcha izoh", nullable: true })
  note?: string | null;
}

export class CashFlowResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'CF-2026-0001' })
  documentNumber: string;

  @ApiProperty({ example: '2026-04-01T10:30:00.000Z' })
  documentDate: Date;

  @ApiProperty({ enum: CASH_FLOW_STATUSES, example: 'confirmed' })
  status: (typeof CASH_FLOW_STATUSES)[number];

  @ApiProperty({ example: 1 })
  financialAccountId: number;

  @ApiPropertyOptional({ example: 1, nullable: true })
  branchId?: number | null;

  @ApiProperty({ example: '1500000.00' })
  totalInUzs: string;

  @ApiProperty({ example: '350000.00' })
  totalOutUzs: string;

  @ApiPropertyOptional({ example: '12650.0000', nullable: true })
  usdRateSnapshot?: string | null;

  @ApiPropertyOptional({ example: 'admin', nullable: true })
  confirmedBy?: string | null;

  @ApiPropertyOptional({ example: 'Kunlik kassa amali', nullable: true })
  notes?: string | null;

  @ApiProperty({ type: () => CashFlowLineResponseDto, isArray: true })
  lines: CashFlowLineResponseDto[];
}

export class CashFlowListResponseDto {
  @ApiProperty({ example: 12 })
  count: number;

  @ApiProperty({ type: () => CashFlowResponseDto, isArray: true })
  results: CashFlowResponseDto[];

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 20 })
  limit: number;

  @ApiProperty({ example: 1 })
  totalPages: number;
}
