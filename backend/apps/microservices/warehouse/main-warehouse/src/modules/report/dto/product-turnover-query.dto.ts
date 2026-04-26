import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  MaxLength,
} from 'class-validator';
import { ReportDateRangeQueryDto } from './report-date-range-query.dto';

export const PRODUCT_TURNOVER_PRICE_TYPES = [
  'incoming',
  'wholesale',
  'retail',
  'price3',
] as const;
export type ProductTurnoverPriceType =
  (typeof PRODUCT_TURNOVER_PRICE_TYPES)[number];

export const PRODUCT_TURNOVER_CURRENCIES = ['UZS', 'USD'] as const;
export type ProductTurnoverCurrency =
  (typeof PRODUCT_TURNOVER_CURRENCIES)[number];

export class ProductTurnoverQueryDto extends ReportDateRangeQueryDto {
  @ApiPropertyOptional({ example: 1, description: 'Warehouse ID (default: 1)' })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  warehouseId?: number;

  @ApiPropertyOptional({
    example: 'incoming',
    enum: PRODUCT_TURNOVER_PRICE_TYPES,
    description: 'Price mode used for amount calculations',
  })
  @IsOptional()
  @IsIn(PRODUCT_TURNOVER_PRICE_TYPES)
  priceType?: ProductTurnoverPriceType;

  @ApiPropertyOptional({
    example: 'UZS',
    enum: PRODUCT_TURNOVER_CURRENCIES,
  })
  @IsOptional()
  @IsIn(PRODUCT_TURNOVER_CURRENCIES)
  currency?: ProductTurnoverCurrency;

  @ApiPropertyOptional({
    example: 'sarguzasht',
    description: 'Search by title or Code',
  })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  q?: string;

  @ApiPropertyOptional({
    example: 'book',
    enum: ['book', 'product'],
  })
  @IsOptional()
  @IsIn(['book', 'product'])
  itemType?: 'book' | 'product';

  @ApiPropertyOptional({ example: 1, default: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  page?: number;

  @ApiPropertyOptional({ example: 200, default: 200, maximum: 200 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  @Max(200)
  limit?: number;
}
