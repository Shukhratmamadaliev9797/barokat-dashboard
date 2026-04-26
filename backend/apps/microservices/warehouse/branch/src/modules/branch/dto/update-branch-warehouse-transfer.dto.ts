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

export class UpdateBranchWarehouseTransferLineDto {
  @ApiProperty({ example: 12 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  bookVariantId: number;

  @ApiProperty({ example: 20 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  quantity: number;

  @ApiPropertyOptional({
    example: 10000,
    description: 'Optional override for branch sale price (chakana)',
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  branchSalePrice?: number;

  @ApiPropertyOptional({
    example: 12000,
    description: 'Optional override for branch retail/3-price',
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  branchRetailPrice?: number;
}

export class UpdateBranchWarehouseTransferDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Optional new target branch id',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  branchId?: number;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  sourceWarehouseId: number;

  @ApiPropertyOptional({ example: "Ombordan to'g'ridan to'g'ri o'tkazma" })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({
    type: () => UpdateBranchWarehouseTransferLineDto,
    isArray: true,
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateBranchWarehouseTransferLineDto)
  lines: UpdateBranchWarehouseTransferLineDto[];
}
