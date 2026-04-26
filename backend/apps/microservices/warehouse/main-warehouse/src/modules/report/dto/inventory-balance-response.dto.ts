import { ApiProperty } from '@nestjs/swagger';

export class InventoryBalanceRowDto {
  @ApiProperty({ example: 101 })
  bookVariantId: number;

  @ApiProperty({ example: 'Elektron kalkulyator KD-1005' })
  title: string;

  @ApiProperty({ example: 'KD-1005', nullable: true })
  code: string | null;

  @ApiProperty({ example: '9.000' })
  quantity: string;

  @ApiProperty({ example: '13000.00' })
  unitPrice: string;

  @ApiProperty({ example: '117000.00' })
  amount: string;
}

export class InventoryBalanceTotalsDto {
  @ApiProperty({ example: '116989.000' })
  quantity: string;

  @ApiProperty({ example: '627227816.00' })
  amount: string;
}

export class InventoryBalanceResponseDto {
  @ApiProperty({ example: 'inventory-balance' })
  report: 'inventory-balance';

  @ApiProperty({ example: true })
  implemented: boolean;

  @ApiProperty({ example: 1, nullable: true })
  warehouseId: number | null;

  @ApiProperty({ example: 'warehouse', enum: ['warehouse', 'branch'] })
  ownerType: 'warehouse' | 'branch';

  @ApiProperty({ example: '2026-03-01' })
  dateFrom: string;

  @ApiProperty({ example: '2026-03-31' })
  dateTo: string;

  @ApiProperty({ example: '2026-03-31' })
  asOfDate: string;

  @ApiProperty({
    example: 'incoming',
    enum: ['incoming', 'wholesale', 'retail', 'price3'],
  })
  priceType: 'incoming' | 'wholesale' | 'retail' | 'price3';

  @ApiProperty({ example: 'UZS', enum: ['UZS', 'USD'] })
  currency: 'UZS' | 'USD';

  @ApiProperty({ example: '12600.0000' })
  exchangeRate: string;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 200 })
  limit: number;

  @ApiProperty({ example: 350 })
  total: number;

  @ApiProperty({ type: () => InventoryBalanceTotalsDto })
  totals: InventoryBalanceTotalsDto;

  @ApiProperty({ type: () => InventoryBalanceRowDto, isArray: true })
  rows: InventoryBalanceRowDto[];
}
