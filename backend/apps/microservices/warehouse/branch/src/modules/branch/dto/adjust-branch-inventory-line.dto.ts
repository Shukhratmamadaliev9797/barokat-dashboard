import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';

export class AdjustBranchInventoryLineDto {
  @ApiPropertyOptional({ example: 10 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(0)
  onHandQuantity?: number;

  @ApiPropertyOptional({ example: 0 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(0)
  reservedQuantity?: number;

  @ApiPropertyOptional({ example: 25000 })
  @Type(() => Number)
  @IsOptional()
  @Min(0)
  warehousePurchasePrice?: number;

  @ApiPropertyOptional({ example: 32000 })
  @Type(() => Number)
  @IsOptional()
  @Min(0)
  sellingPrice?: number;

  @ApiPropertyOptional({ example: 32000 })
  @Type(() => Number)
  @IsOptional()
  @Min(0)
  salePrice?: number;

  @ApiPropertyOptional({ example: 35000 })
  @Type(() => Number)
  @IsOptional()
  @Min(0)
  retailPrice?: number;
}
