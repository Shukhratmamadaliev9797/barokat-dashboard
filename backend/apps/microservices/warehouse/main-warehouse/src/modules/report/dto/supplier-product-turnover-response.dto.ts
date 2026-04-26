import { ApiProperty } from '@nestjs/swagger';

export class SupplierProductTurnoverRowDto {
  @ApiProperty({ example: 501 })
  stockLotId: number;

  @ApiProperty({ example: 101 })
  bookVariantId: number;

  @ApiProperty({ example: 'Lavh (zamonaviy naqshinkor) MDF 0.7' })
  product: string;

  @ApiProperty({ example: 'Code-0001', nullable: true })
  code: string | null;

  @ApiProperty({ example: '13.12.2025', nullable: true })
  batch: string | null;

  @ApiProperty({ example: 'Ikromjon aka (Lavx)', nullable: true })
  supplierName: string | null;

  @ApiProperty({ example: '65000.00' })
  incomingPrice: string;

  @ApiProperty({ example: '22.000' })
  openingQty: string;

  @ApiProperty({ example: '1430000.00' })
  openingSum: string;

  @ApiProperty({ example: '0.000' })
  inQty: string;

  @ApiProperty({ example: '0.00' })
  inSum: string;

  @ApiProperty({ example: '16.000' })
  outQty: string;

  @ApiProperty({ example: '1040000.00' })
  outSum: string;

  @ApiProperty({ example: '6.000' })
  closingQty: string;

  @ApiProperty({ example: '390000.00' })
  closingSum: string;
}

export class SupplierProductTurnoverTotalsDto {
  @ApiProperty({ example: '168.000' })
  openingQty: string;

  @ApiProperty({ example: '11145000.00' })
  openingSum: string;

  @ApiProperty({ example: '84.000' })
  inQty: string;

  @ApiProperty({ example: '5880000.00' })
  inSum: string;

  @ApiProperty({ example: '162.000' })
  outQty: string;

  @ApiProperty({ example: '11260000.00' })
  outSum: string;

  @ApiProperty({ example: '90.000' })
  closingQty: string;

  @ApiProperty({ example: '5765000.00' })
  closingSum: string;
}

export class SupplierProductTurnoverResponseDto {
  @ApiProperty({ example: 'supplier-product-turnover' })
  report: 'supplier-product-turnover';

  @ApiProperty({ example: true })
  implemented: boolean;

  @ApiProperty({ example: 1, nullable: true })
  warehouseId: number | null;

  @ApiProperty({ example: '2026-03-01' })
  dateFrom: string;

  @ApiProperty({ example: '2026-03-31' })
  dateTo: string;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 200 })
  limit: number;

  @ApiProperty({ example: 87 })
  total: number;

  @ApiProperty({ type: () => SupplierProductTurnoverTotalsDto })
  totals: SupplierProductTurnoverTotalsDto;

  @ApiProperty({ type: () => SupplierProductTurnoverRowDto, isArray: true })
  rows: SupplierProductTurnoverRowDto[];
}
