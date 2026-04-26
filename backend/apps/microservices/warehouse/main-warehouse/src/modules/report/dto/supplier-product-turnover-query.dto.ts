import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { ReportDateRangeQueryDto } from './report-date-range-query.dto';

export class SupplierProductTurnoverQueryDto extends ReportDateRangeQueryDto {
  @ApiPropertyOptional({ example: 1, description: 'Warehouse ID (default: 1)' })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  warehouseId?: number;

  @ApiPropertyOptional({ example: 12, description: 'Supplier ID filter' })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  supplierId?: number;

  @ApiPropertyOptional({ example: 101, description: 'Book variant ID filter' })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  bookVariantId?: number;

  @ApiPropertyOptional({
    example: 'ikromjon',
    description: "Search by ta'minotchi nomi yoki telefoni",
  })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  supplierQuery?: string;

  @ApiPropertyOptional({
    example: 'lavh',
    description: 'Search by mahsulot nomi yoki kodi',
  })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  productQuery?: string;

  @ApiPropertyOptional({ example: 1, default: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ example: 200, default: 200, minimum: 1, maximum: 500 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(500)
  limit?: number = 200;
}
