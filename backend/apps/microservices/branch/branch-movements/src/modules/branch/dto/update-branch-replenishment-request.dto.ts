import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

export class UpdateBranchReplenishmentRequestLineDto {
  @ApiPropertyOptional({ example: 12 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  bookVariantId: number;

  @ApiPropertyOptional({ example: 20 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  requestedQuantity: number;

  @ApiPropertyOptional({
    example: 22000,
    description: "Ombor fillialga sotayotgan narx (1 dona)",
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  transferUnitPrice?: number;

  @ApiPropertyOptional({
    example: 28000,
    description: 'Fillialdagi sotish narxi (1 dona)',
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  branchSaleUnitPrice?: number;
}

export class UpdateBranchReplenishmentRequestDto {
  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  sourceWarehouseId?: number;

  @ApiPropertyOptional({ example: "So'rov tahrirlandi" })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({
    type: () => UpdateBranchReplenishmentRequestLineDto,
    isArray: true,
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateBranchReplenishmentRequestLineDto)
  lines?: UpdateBranchReplenishmentRequestLineDto[];
}
