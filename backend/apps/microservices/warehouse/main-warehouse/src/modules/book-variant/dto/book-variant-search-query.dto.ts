import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class BookVariantSearchQueryDto {
  @ApiPropertyOptional({
    description: 'Search text (barcode or title)',
    example: 'Atomik',
  })
  @IsOptional()
  @IsString()
  q?: string;

  @ApiPropertyOptional({
    description: 'Maximum results (1–50, default 20)',
    example: 20,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  @Type(() => Number)
  limit?: number;

  @ApiPropertyOptional({ description: 'Results offset (0+)', example: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  offset?: number;

  @ApiPropertyOptional({
    description: 'Only variants that have at least one incoming stock record',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === true || value === 'true') return true;
    if (value === false || value === 'false') return false;
    return undefined;
  })
  hasIncoming?: boolean;

  @ApiPropertyOptional({
    enum: ['book', 'product'],
    description: 'Filter by item type',
  })
  @IsOptional()
  @IsIn(['book', 'product'])
  itemType?: 'book' | 'product';

  @ApiPropertyOptional({
    description: 'Filter stock snapshots by source warehouse ownership',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  warehouseId?: number;

  @ApiPropertyOptional({
    description: 'Filter by active collection ID',
    example: 12,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  collectionId?: number;

  @ApiPropertyOptional({
    description: 'Only include variants visible for web/app storefront',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === true || value === 'true') return true;
    if (value === false || value === 'false') return false;
    return undefined;
  })
  webVisibleOnly?: boolean;

  @ApiPropertyOptional({
    description:
      'Filter only variants that have confirmed sales and sort by sold quantity (DESC)',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === true || value === 'true') return true;
    if (value === false || value === 'false') return false;
    return undefined;
  })
  bestSellingOnly?: boolean;
}
