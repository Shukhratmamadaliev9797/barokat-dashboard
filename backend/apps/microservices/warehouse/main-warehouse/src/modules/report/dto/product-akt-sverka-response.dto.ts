import { ApiProperty } from '@nestjs/swagger';

export class ProductAktSverkaRowDto {
  @ApiProperty({ example: '2026-03-14T08:15:00.000Z' })
  movedAt: Date;

  @ApiProperty({ example: 'MAHSULOTLAR SAVDOSI #SD-2026-0021' })
  operation: string;

  @ApiProperty({ example: 'LOT-20260314-101', nullable: true })
  lotNumber: string | null;

  @ApiProperty({ example: 'Shavkat aka', nullable: true })
  counterparty: string | null;

  @ApiProperty({ example: '0.000' })
  qtyIn: string;

  @ApiProperty({ example: '5.000' })
  qtyOut: string;

  @ApiProperty({ example: 'sale' })
  sourceType: string;

  @ApiProperty({ example: 221 })
  sourceId: number;
}

export class ProductAktSverkaResponseDto {
  @ApiProperty({ example: 'product-akt-sverka' })
  report: 'product-akt-sverka';

  @ApiProperty({ example: true })
  implemented: boolean;

  @ApiProperty({ example: 101 })
  bookVariantId: number;

  @ApiProperty({ example: 1, nullable: true })
  warehouseId: number | null;

  @ApiProperty({ example: '2026-03-01', nullable: true })
  dateFrom: string | null;

  @ApiProperty({ example: '2026-03-31', nullable: true })
  dateTo: string | null;

  @ApiProperty({ example: '12.000' })
  openingBalance: string;

  @ApiProperty({ example: '45.000' })
  periodIn: string;

  @ApiProperty({ example: '31.000' })
  periodOut: string;

  @ApiProperty({ example: '26.000' })
  closingBalance: string;

  @ApiProperty({ type: () => ProductAktSverkaRowDto, isArray: true })
  rows: ProductAktSverkaRowDto[];
}
