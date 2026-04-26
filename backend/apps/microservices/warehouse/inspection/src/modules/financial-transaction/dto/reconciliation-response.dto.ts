import { ApiProperty } from '@nestjs/swagger';

export class ReconciliationCurrencyRowDto {
  @ApiProperty({ enum: ['UZS', 'USD', 'CARD'], example: 'UZS' })
  currency: 'UZS' | 'USD' | 'CARD';

  @ApiProperty({ example: 1000000 })
  debit: number;

  @ApiProperty({ example: 1000000 })
  debitInUzs: number;

  @ApiProperty({ example: 250000 })
  credit: number;

  @ApiProperty({ example: 250000 })
  creditInUzs: number;

  @ApiProperty({ example: 750000 })
  balance: number;

  @ApiProperty({ example: 5 })
  txCount: number;
}

export class ReconciliationResponseDto {
  @ApiProperty({ example: 12 })
  accountId: number;

  @ApiProperty({ example: '2026-02-01', nullable: true })
  dateFrom: string | null;

  @ApiProperty({ example: '2026-02-29', nullable: true })
  dateTo: string | null;

  @ApiProperty({ type: () => ReconciliationCurrencyRowDto, isArray: true })
  rows: ReconciliationCurrencyRowDto[];
}
