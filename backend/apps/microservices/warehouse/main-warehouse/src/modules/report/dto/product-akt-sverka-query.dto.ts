import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsPositive } from 'class-validator';
import { ReportDateRangeQueryDto } from './report-date-range-query.dto';

export class ProductAktSverkaQueryDto extends ReportDateRangeQueryDto {
  @ApiProperty({ example: 101, description: 'Book variant ID' })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  bookVariantId: number;

  @ApiPropertyOptional({ example: 1, description: 'Warehouse ID' })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  warehouseId?: number;
}
