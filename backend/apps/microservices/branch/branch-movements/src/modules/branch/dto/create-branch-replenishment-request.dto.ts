import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { BRANCH_REPLENISHMENT_ORIGIN_TYPES } from '../entities/branch-replenishment-request.entity';

export class CreateBranchReplenishmentRequestLineDto {
  @ApiProperty({ example: 12 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  bookVariantId: number;

  @ApiProperty({ example: 20 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  requestedQuantity: number;

  @ApiPropertyOptional({ example: 22000, description: 'Ombor fillialga sotayotgan narx (1 dona)' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  transferUnitPrice?: number;

  @ApiPropertyOptional({ example: 28000, description: 'Fillialdagi sotish narxi (1 dona)' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  branchSaleUnitPrice?: number;
}

export class CreateBranchReplenishmentRequestDto {
  @ApiPropertyOptional({
    enum: BRANCH_REPLENISHMENT_ORIGIN_TYPES,
    example: 'branch_request',
  })
  @IsOptional()
  @IsIn(BRANCH_REPLENISHMENT_ORIGIN_TYPES)
  originType?: (typeof BRANCH_REPLENISHMENT_ORIGIN_TYPES)[number];

  @ApiPropertyOptional({
    example: 'branch-user-12',
    description:
      "Agar so'rov branch nomidan yaratilayotgan bo'lsa, branch user ID",
  })
  @IsOptional()
  @IsString()
  requestedByBranchUserId?: string;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  sourceWarehouseId: number;

  @ApiPropertyOptional({ example: 'Urgent refill for weekend sales' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({ type: () => CreateBranchReplenishmentRequestLineDto, isArray: true })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateBranchReplenishmentRequestLineDto)
  lines: CreateBranchReplenishmentRequestLineDto[];
}
