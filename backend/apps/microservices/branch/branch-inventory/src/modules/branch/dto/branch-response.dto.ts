import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BRANCH_STATUSES } from '../entities/branch.entity';

export class BranchInventoryResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1 })
  branchId: number;

  @ApiProperty({ example: 12 })
  bookVariantId: number;

  @ApiProperty({ example: 25 })
  onHandQuantity: number;

  @ApiProperty({ example: 0 })
  reservedQuantity: number;

  @ApiProperty({ example: 25000 })
  warehousePurchasePrice: number;

  @ApiPropertyOptional({ example: 32000, nullable: true })
  sellingPrice?: number | null;

  @ApiPropertyOptional({ example: 32000, nullable: true })
  salePrice?: number | null;

  @ApiPropertyOptional({ example: 35000, nullable: true })
  retailPrice?: number | null;

  @ApiPropertyOptional({ example: '2026-03-02T10:00:00.000Z', nullable: true })
  lastMovementAt?: Date | null;

  @ApiProperty({ example: '2026-03-02T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-03-02T10:00:00.000Z' })
  updatedAt: Date;
}

export class BranchResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Chilonzor Branch' })
  name: string;

  @ApiProperty({ example: 'FIL-001' })
  branchDocument: string;

  @ApiProperty({ enum: BRANCH_STATUSES, example: 'active' })
  status: (typeof BRANCH_STATUSES)[number];

  @ApiPropertyOptional({ example: '+998901234567', nullable: true })
  phoneNumber?: string | null;

  @ApiPropertyOptional({ example: 'branch@example.com', nullable: true })
  email?: string | null;
  @ApiProperty({ example: '12 Muqimiy Street' })
  addressLine1: string;
  @ApiPropertyOptional({ example: 'Tashkent', nullable: true })
  city?: string | null;

  @ApiPropertyOptional({ example: 'Tashkent Region', nullable: true })
  region?: string | null;

  @ApiPropertyOptional({ example: 'Main district branch', nullable: true })
  notes?: string | null;

  @ApiProperty({ example: 0 })
  inventoryCount: number;

  @ApiProperty({ example: '2026-03-02T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-03-02T10:00:00.000Z' })
  updatedAt: Date;
}
