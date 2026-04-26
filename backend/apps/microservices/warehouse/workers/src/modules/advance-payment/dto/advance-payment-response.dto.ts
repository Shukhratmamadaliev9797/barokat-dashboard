import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AdvancePaymentResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 11 })
  employeeId: number;

  @ApiProperty({ example: 'Ali Valiyev' })
  employeeName: string;

  @ApiProperty({ example: 750000 })
  amount: number;

  @ApiProperty({ example: 'som' })
  paymentType: 'som' | 'dollar' | 'otkazma';

  @ApiProperty({ example: 'advance' })
  entryType: 'advance' | 'salary';

  @ApiProperty({ example: 3200000 })
  monthlySalarySnapshot: number;

  @ApiProperty({ example: 2450000 })
  remainingSalarySnapshot: number;

  @ApiProperty({ example: '2026-03-17T08:10:00.000Z' })
  paymentDate: string;

  @ApiPropertyOptional({ example: 'Admin User' })
  paidByUser?: string | null;

  @ApiPropertyOptional({ example: 'Mart oyi avansi' })
  note?: string | null;

  @ApiPropertyOptional({ example: 550 })
  financialTransactionId?: number | null;
}
