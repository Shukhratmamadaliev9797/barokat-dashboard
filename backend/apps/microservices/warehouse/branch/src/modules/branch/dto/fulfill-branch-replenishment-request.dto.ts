import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsOptional,
  IsPositive,
  ValidateNested,
} from 'class-validator';

export class FulfillBranchReplenishmentRequestLineDto {
  @ApiPropertyOptional({ example: 12 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  bookVariantId?: number;

  @ApiPropertyOptional({ example: 12 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  fulfilledQuantity?: number;
}

export class FulfillBranchReplenishmentRequestDto {
  @ApiPropertyOptional({
    type: () => FulfillBranchReplenishmentRequestLineDto,
    isArray: true,
    description: 'Optional per-line fulfilled quantities.',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FulfillBranchReplenishmentRequestLineDto)
  lines?: FulfillBranchReplenishmentRequestLineDto[];
}
