import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  BRANCH_REPLENISHMENT_ORIGIN_TYPES,
  BRANCH_REPLENISHMENT_STATUSES,
} from '../entities/branch-replenishment-request.entity';

export class BranchReplenishmentRequestLineResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1 })
  requestId: number;

  @ApiProperty({ example: 12 })
  bookVariantId: number;

  @ApiProperty({ example: 20 })
  requestedQuantity: number;

  @ApiPropertyOptional({ example: 15, nullable: true })
  approvedQuantity?: number | null;

  @ApiPropertyOptional({ example: 10, nullable: true })
  fulfilledQuantity?: number | null;

  @ApiPropertyOptional({ example: 18000, nullable: true })
  warehouseUnitCost?: number | null;

  @ApiPropertyOptional({ example: 22000, nullable: true })
  transferUnitPrice?: number | null;

  @ApiPropertyOptional({ example: 28000, nullable: true })
  branchSaleUnitPrice?: number | null;

  @ApiPropertyOptional({ example: 4000, nullable: true })
  transferProfitPerUnit?: number | null;

  @ApiPropertyOptional({ example: 80000, nullable: true })
  transferProfitTotal?: number | null;
}

export class BranchReplenishmentRequestResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'BRR-2026-0001' })
  requestNumber: string;

  @ApiProperty({ example: 2 })
  branchId: number;

  @ApiProperty({ example: 1 })
  sourceWarehouseId: number;

  @ApiProperty({ enum: BRANCH_REPLENISHMENT_STATUSES, example: 'submitted' })
  status: (typeof BRANCH_REPLENISHMENT_STATUSES)[number];

  @ApiProperty({ enum: BRANCH_REPLENISHMENT_ORIGIN_TYPES, example: 'branch_request' })
  originType: (typeof BRANCH_REPLENISHMENT_ORIGIN_TYPES)[number];

  @ApiProperty({ example: '77' })
  requestedByUserId: string;

  @ApiPropertyOptional({ example: 'branch-user-12', nullable: true })
  requestedByBranchUserId?: string | null;

  @ApiPropertyOptional({ example: 'warehouse-user-1', nullable: true })
  createdByWarehouseUserId?: string | null;

  @ApiPropertyOptional({ example: '1', nullable: true })
  approvedByUserId?: string | null;

  @ApiProperty({ example: '2026-03-02T10:00:00.000Z' })
  requestedAt: Date;

  @ApiPropertyOptional({ example: '2026-03-02T10:30:00.000Z', nullable: true })
  approvedAt?: Date | null;

  @ApiPropertyOptional({ example: '2026-03-02T11:00:00.000Z', nullable: true })
  fulfilledAt?: Date | null;

  @ApiPropertyOptional({ example: 'Urgent refill', nullable: true })
  notes?: string | null;

  @ApiProperty({ type: () => BranchReplenishmentRequestLineResponseDto, isArray: true })
  lines: BranchReplenishmentRequestLineResponseDto[];

  @ApiProperty({ example: '2026-03-02T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-03-02T10:00:00.000Z' })
  updatedAt: Date;
}
