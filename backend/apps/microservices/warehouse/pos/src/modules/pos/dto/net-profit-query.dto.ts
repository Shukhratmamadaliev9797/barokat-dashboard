import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsISO8601, IsOptional, IsString, MaxLength } from 'class-validator';

export class NetProfitQueryDto {
  @ApiPropertyOptional({ description: 'Start date (YYYY-MM-DD)' })
  @IsOptional()
  @IsISO8601()
  dateFrom?: string;

  @ApiPropertyOptional({ description: 'End date (YYYY-MM-DD)' })
  @IsOptional()
  @IsISO8601()
  dateTo?: string;

  @ApiPropertyOptional({ description: 'Product search text' })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  productQ?: string;

  @ApiPropertyOptional({ description: 'Customer search text' })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  customerQ?: string;
}
