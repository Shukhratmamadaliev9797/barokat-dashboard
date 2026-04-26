import { ApiProperty } from '@nestjs/swagger';

export class SalesRegisterRowDto {
  @ApiProperty({ example: 101 })
  id: number;

  @ApiProperty({ example: 'SD-2026-000101' })
  documentNumber: string;

  @ApiProperty({ example: "Matematika 6 (rangli) / Rus tili testlar to'plami", nullable: true })
  productName: string | null;

  @ApiProperty({ example: 'confirmed' })
  status: string;

  @ApiProperty({ example: 'retail_cash' })
  saleType: string;

  @ApiProperty({ example: 2, nullable: true })
  branchId: number | null;

  @ApiProperty({ example: 'UZS' })
  currency: string;

  @ApiProperty({ example: '145000.00' })
  subtotal: string;

  @ApiProperty({
    example: '99000.00',
    description: 'Jami tannarx (sale_document_line.cost_price_fifo × quantity)',
  })
  incomingTotal: string;

  @ApiProperty({ example: '5000.00' })
  discountTotal: string;

  @ApiProperty({ example: '0.00' })
  taxTotal: string;

  @ApiProperty({ example: '140000.00' })
  grandTotal: string;

  @ApiProperty({
    example: '140000.00',
    description: 'Jami sotish summasi (sale_document_line.line_total yig‘indisi)',
  })
  saleTotal: string;

  @ApiProperty({
    example: '41000.00',
    description: 'Foyda (saleTotal - incomingTotal)',
  })
  profitTotal: string;

  @ApiProperty({ example: '140000.00' })
  paidTotal: string;

  @ApiProperty({ example: '0.00' })
  debtTotal: string;

  @ApiProperty({ example: 3 })
  itemsCount: number;

  @ApiProperty({ example: '2026-03-03T08:30:00.000Z', nullable: true })
  confirmedAt: Date | null;

  @ApiProperty({ example: '2026-03-03T08:20:00.000Z' })
  createdAt: Date;
}

export class SalesRegisterResponseDto {
  @ApiProperty({ example: 'sales-register' })
  report: 'sales-register';

  @ApiProperty({ example: true })
  implemented: boolean;

  @ApiProperty({
    example:
      'Branch-aware sale register based on confirmed sale_document rows.',
  })
  message: string;

  @ApiProperty({ example: '2026-02-01', nullable: true })
  dateFrom: string | null;

  @ApiProperty({ example: '2026-02-29', nullable: true })
  dateTo: string | null;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 50 })
  limit: number;

  @ApiProperty({ example: 1240 })
  total: number;

  @ApiProperty({ example: 2, nullable: true })
  branchId: number | null;

  @ApiProperty({ type: () => SalesRegisterRowDto, isArray: true })
  rows: SalesRegisterRowDto[];
}
