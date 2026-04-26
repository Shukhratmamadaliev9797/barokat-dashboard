import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsPositive, Max, Min } from 'class-validator';
import { ReportDateRangeQueryDto } from './report-date-range-query.dto';

export class SalesRegisterQueryDto extends ReportDateRangeQueryDto {
  @ApiPropertyOptional({
    example: 2,
    description: 'Branch ID (temporarily mapped to sale_document.warehouse_id)',
  })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  branchId?: number;

  @ApiPropertyOptional({ example: 1, default: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ example: 50, default: 50, minimum: 1, maximum: 200 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(200)
  limit?: number = 50;
}
