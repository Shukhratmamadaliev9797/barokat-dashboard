import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsPositive } from 'class-validator';
import { ReportDateRangeQueryDto } from './report-date-range-query.dto';

export class ReportReconciliationQueryDto extends ReportDateRangeQueryDto {
  @ApiProperty({ example: 12 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  accountId: number;
}
