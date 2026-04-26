import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BRANCH_WAREHOUSE_TRANSFER_STATUSES } from '../entities/branch-warehouse-transfer.entity';

export class BranchWarehouseTransferLineResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1 })
  transferId: number;

  @ApiProperty({ example: 12 })
  bookVariantId: number;

  @ApiProperty({ example: 20 })
  quantity: number;

  @ApiPropertyOptional({ example: 8500, nullable: true })
  incomingUnitPrice?: number | null;

  @ApiPropertyOptional({ example: 12000, nullable: true })
  branchSalePrice?: number | null;

  @ApiPropertyOptional({ example: 14000, nullable: true })
  branchRetailPrice?: number | null;

  @ApiPropertyOptional({ example: 170000, nullable: true })
  lineTotalIncoming?: number | null;
}

export class BranchWarehouseTransferResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'BWT-2026-0001' })
  transferNumber: string;

  @ApiProperty({ example: 2 })
  branchId: number;

  @ApiProperty({ example: 1 })
  sourceWarehouseId: number;

  @ApiProperty({
    enum: BRANCH_WAREHOUSE_TRANSFER_STATUSES,
    example: 'transferred',
  })
  status: (typeof BRANCH_WAREHOUSE_TRANSFER_STATUSES)[number];

  @ApiProperty({ example: '77' })
  createdByUserId: string;

  @ApiProperty({ example: '2026-03-25T10:00:00.000Z' })
  createdAtWorkflow: Date;

  @ApiPropertyOptional({
    example: "Ombordan to'g'ridan to'g'ri o'tkazma",
    nullable: true,
  })
  notes?: string | null;

  @ApiProperty({
    type: () => BranchWarehouseTransferLineResponseDto,
    isArray: true,
  })
  lines: BranchWarehouseTransferLineResponseDto[];

  @ApiProperty({ example: 200000 })
  totalIncomingAmount: number;

  @ApiProperty({ example: '2026-03-25T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-03-25T10:00:00.000Z' })
  updatedAt: Date;
}
