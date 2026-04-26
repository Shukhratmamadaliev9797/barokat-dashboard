import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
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

  @ApiPropertyOptional({ example: 22000 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  transferUnitPrice?: number;
}

export class UpdateBranchReplenishmentRequestDto {
  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  sourceWarehouseId?: number;

  @ApiPropertyOptional({ example: "So'rov tahrir izohi" })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({
    type: () => UpdateBranchReplenishmentRequestLineDto,
    isArray: true,
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateBranchReplenishmentRequestLineDto)
  lines: UpdateBranchReplenishmentRequestLineDto[];
}
