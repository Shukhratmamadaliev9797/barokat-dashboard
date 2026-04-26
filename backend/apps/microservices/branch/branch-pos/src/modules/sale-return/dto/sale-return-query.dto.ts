import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Matches, Max, Min } from 'class-validator';
import { SALE_RETURN_MODES, SALE_RETURN_STATUSES } from '../helpers/sale-return.enums';

export class SaleReturnQueryDto {
  @ApiPropertyOptional({ enum: SALE_RETURN_STATUSES, example: 'draft' })
  @IsOptional()
  @IsIn(SALE_RETURN_STATUSES)
  status?: (typeof SALE_RETURN_STATUSES)[number];

  @ApiPropertyOptional({ enum: SALE_RETURN_MODES, example: 'linked' })
  @IsOptional()
  @IsIn(SALE_RETURN_MODES)
  mode?: (typeof SALE_RETURN_MODES)[number];

  @ApiPropertyOptional({ example: '2026-02-01', description: 'YYYY-MM-DD' })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  dateFrom?: string;

  @ApiPropertyOptional({ example: '2026-02-29', description: 'YYYY-MM-DD' })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  dateTo?: string;

  @ApiPropertyOptional({ example: 1, default: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ example: 20, default: 20, minimum: 1, maximum: 100 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;
}
