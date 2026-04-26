import { ApiProperty } from '@nestjs/swagger';

export class ProductTurnoverRowDto {
  @ApiProperty({ example: 101 })
  bookVariantId: number;

  @ApiProperty({ example: 'Termos Vacuum Flask SPORTS 500 ml' })
  title: string;

  @ApiProperty({ example: 'Code-0001', nullable: true })
  code: string | null;

  @ApiProperty({ example: 'product', enum: ['book', 'product'] })
  itemType: 'book' | 'product';

  @ApiProperty({ example: '46500.00' })
  unitPrice: string;

  @ApiProperty({ example: '1.000' })
  openingQty: string;

  @ApiProperty({ example: '46500.00' })
  openingSum: string;

  @ApiProperty({ example: '12.000' })
  inQty: string;

  @ApiProperty({ example: '558000.00' })
  inSum: string;

  @ApiProperty({ example: '4.000' })
  outQty: string;

  @ApiProperty({ example: '186000.00' })
  outSum: string;

  @ApiProperty({ example: '9.000' })
  closingQty: string;

  @ApiProperty({ example: '418500.00' })
  closingSum: string;
}

export class ProductTurnoverTotalsDto {
  @ApiProperty({ example: '131027.000' })
  openingQty: string;

  @ApiProperty({ example: '498594369.00' })
  openingSum: string;

  @ApiProperty({ example: '1534.000' })
  inQty: string;

  @ApiProperty({ example: '59172070.00' })
  inSum: string;

  @ApiProperty({ example: '19668.000' })
  outQty: string;

  @ApiProperty({ example: '58480440.50' })
  outSum: string;

  @ApiProperty({ example: '112893.000' })
  closingQty: string;

  @ApiProperty({ example: '499285998.50' })
  closingSum: string;
}

export class ProductTurnoverResponseDto {
  @ApiProperty({ example: 'product-turnover' })
  report: 'product-turnover';

  @ApiProperty({ example: true })
  implemented: boolean;

  @ApiProperty({ example: 1, nullable: true })
  warehouseId: number | null;

  @ApiProperty({ example: '2026-03-01' })
  dateFrom: string;

  @ApiProperty({ example: '2026-03-31' })
  dateTo: string;

  @ApiProperty({
    example: 'incoming',
    enum: ['incoming', 'wholesale', 'retail', 'price3'],
  })
  priceType: 'incoming' | 'wholesale' | 'retail' | 'price3';

  @ApiProperty({ example: 'UZS', enum: ['UZS', 'USD'] })
  currency: 'UZS' | 'USD';

  @ApiProperty({ example: '12350.0000' })
  exchangeRate: string;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 200 })
  limit: number;

  @ApiProperty({ example: 342 })
  total: number;

  @ApiProperty({ type: () => ProductTurnoverTotalsDto })
  totals: ProductTurnoverTotalsDto;

  @ApiProperty({ type: () => ProductTurnoverRowDto, isArray: true })
  rows: ProductTurnoverRowDto[];
}
