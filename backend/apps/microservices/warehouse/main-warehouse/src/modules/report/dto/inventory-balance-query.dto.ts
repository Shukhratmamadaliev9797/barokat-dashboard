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
  Min,
} from 'class-validator';
import { ReportDateRangeQueryDto } from './report-date-range-query.dto';

export const INVENTORY_BALANCE_PRICE_TYPES = [
  'incoming',
  'wholesale',
  'retail',
  'price3',
] as const;
export type InventoryBalancePriceType =
  (typeof INVENTORY_BALANCE_PRICE_TYPES)[number];

export const INVENTORY_BALANCE_CURRENCIES = ['UZS', 'USD'] as const;
export type InventoryBalanceCurrency =
  (typeof INVENTORY_BALANCE_CURRENCIES)[number];

export const INVENTORY_BALANCE_OWNER_TYPES = ['warehouse', 'branch'] as const;
export type InventoryBalanceOwnerType =
  (typeof INVENTORY_BALANCE_OWNER_TYPES)[number];

export class InventoryBalanceQueryDto extends ReportDateRangeQueryDto {
  @ApiPropertyOptional({ example: 1, description: 'Warehouse ID (default: 1)' })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  warehouseId?: number;

  @ApiPropertyOptional({
    example: 'warehouse',
    enum: INVENTORY_BALANCE_OWNER_TYPES,
    description: 'Owner type for inventory source (warehouse or branch)',
  })
  @IsOptional()
  @IsIn(INVENTORY_BALANCE_OWNER_TYPES)
  ownerType?: InventoryBalanceOwnerType;

  @ApiPropertyOptional({
    example: 'incoming',
    enum: INVENTORY_BALANCE_PRICE_TYPES,
    description: 'Price mode used for valuation',
  })
  @IsOptional()
  @IsIn(INVENTORY_BALANCE_PRICE_TYPES)
  priceType?: InventoryBalancePriceType;

  @ApiPropertyOptional({
    example: 'UZS',
    enum: INVENTORY_BALANCE_CURRENCIES,
  })
  @IsOptional()
  @IsIn(INVENTORY_BALANCE_CURRENCIES)
  currency?: InventoryBalanceCurrency;

  @ApiPropertyOptional({
    example: 'qalam',
    description: 'Search by product title or code',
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
