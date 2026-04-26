import { ApiProperty } from '@nestjs/swagger';

export type BranchPaymentStatus = 'active' | 'cancelled';

export class BranchPaymentItemDto {
  @ApiProperty({ example: 101 })
  id: number;

  @ApiProperty({ example: 3 })
  branchId: number;

  @ApiProperty({ example: 'Chilonzor filliali' })
  branchName: string;

  @ApiProperty({ enum: ['SOM', 'DOLLAR', 'KARTA'], example: 'SOM' })
  paymentType: 'SOM' | 'DOLLAR' | 'KARTA';

  @ApiProperty({ example: 150000 })
  amount: number;

  @ApiProperty({ example: 'BPM-2026-0001' })
  documentNumber: string;

  @ApiProperty({ example: '2026-03-17T08:00:00.000Z' })
  transactionDate: string;

  @ApiProperty({ example: 'Fillialdan to‘lov olindi', nullable: true })
  notes: string | null;

  @ApiProperty({ enum: ['active', 'cancelled'], example: 'active' })
  status: BranchPaymentStatus;
}

export class BranchPaymentListResponseDto {
  @ApiProperty({ example: 25 })
  count: number;

  @ApiProperty({ type: BranchPaymentItemDto, isArray: true })
  results: BranchPaymentItemDto[];

  @ApiProperty({ example: 1 })
  totalPages: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 50 })
  limit: number;
}
