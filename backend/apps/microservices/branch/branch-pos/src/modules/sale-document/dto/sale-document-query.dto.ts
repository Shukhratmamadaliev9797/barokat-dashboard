import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Matches, Max, Min } from 'class-validator';
import {
  SALE_DOCUMENT_STATUSES,
  SALE_PARTY_TYPES,
  SALE_TYPES,
  type SaleDocumentStatus,
  type SalePartyType,
  type SaleType,
} from '../helpers/sale-document.enums';

export class SaleDocumentQueryDto {
  @ApiPropertyOptional({ enum: SALE_DOCUMENT_STATUSES, example: 'draft' })
  @IsOptional()
  @IsIn(SALE_DOCUMENT_STATUSES)
  status?: SaleDocumentStatus;

  @ApiPropertyOptional({ enum: SALE_TYPES, example: 'retail_cash' })
  @IsOptional()
  @IsIn(SALE_TYPES)
  saleType?: SaleType;

  @ApiPropertyOptional({ enum: SALE_PARTY_TYPES, example: 'customer' })
  @IsOptional()
  @IsIn(SALE_PARTY_TYPES)
  partyType?: SalePartyType;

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
