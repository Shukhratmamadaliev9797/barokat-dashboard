import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsOptional,
  IsPositive,
  ValidateNested,
} from 'class-validator';

export class ApproveBranchReplenishmentRequestLineDto {
  @ApiPropertyOptional({ example: 12 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  bookVariantId?: number;

  @ApiPropertyOptional({ example: 15 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  approvedQuantity?: number;
}

export class ApproveBranchReplenishmentRequestDto {
  @ApiPropertyOptional({
    type: () => ApproveBranchReplenishmentRequestLineDto,
    isArray: true,
    description: 'Optional per-line approved quantities.',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ApproveBranchReplenishmentRequestLineDto)
  lines?: ApproveBranchReplenishmentRequestLineDto[];
}
