import { ApiProperty } from '@nestjs/swagger';

export class SalesRegisterStubResponseDto {
  @ApiProperty({ example: 'sales-register' })
  report: 'sales-register';

  @ApiProperty({ example: false })
  implemented: false;

  @ApiProperty({
    example:
      'Stub only. Final sales-register aggregation is pending after supplier-payment schema completion ' +
      'and POS posting rules.',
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

  @ApiProperty({ type: () => Object, isArray: true })
  rows: Record<string, unknown>[];
}
