import { ApiProperty } from '@nestjs/swagger';

export class ExchangeRateResponseDto {
  @ApiProperty({ example: 12 })
  id: number;

  @ApiProperty({ example: 'USD' })
  baseCurrency: string;

  @ApiProperty({ example: 'UZS' })
  quoteCurrency: string;

  @ApiProperty({ example: 12650.25 })
  rate: number;

  @ApiProperty({ example: '2026-03-03T10:12:00.000Z' })
  effectiveAt: string;

  @ApiProperty({ example: '15', nullable: true })
  changedByUserId: string | null;

  @ApiProperty({ example: 'Admin User', nullable: true })
  changedByUserName?: string | null;

  @ApiProperty({ example: '2026-03-03T10:12:00.000Z' })
  changedAt: string;
}

export class ExchangeRateHistoryListResponseDto {
  @ApiProperty({ example: 35 })
  count: number;

  @ApiProperty({ type: ExchangeRateResponseDto, isArray: true })
  results: ExchangeRateResponseDto[];

  @ApiProperty({ example: 2 })
  totalPages: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 20 })
  limit: number;
}
