import { ApiProperty } from '@nestjs/swagger';

export class CurrencyBalanceDto {
  @ApiProperty({ enum: ['UZS', 'USD', 'CARD'], example: 'UZS' })
  currency: 'UZS' | 'USD' | 'CARD';

  @ApiProperty({ example: 1250000 })
  debit: number;

  @ApiProperty({ example: 300000 })
  credit: number;

  @ApiProperty({ example: 950000 })
  balance: number;
}

export class FinancialAccountBalanceDto {
  @ApiProperty({ example: 12 })
  accountId: number;

  @ApiProperty({ type: () => CurrencyBalanceDto, isArray: true })
  rows: CurrencyBalanceDto[];
}
