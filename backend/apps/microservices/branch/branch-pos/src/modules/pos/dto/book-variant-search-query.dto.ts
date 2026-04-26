import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class BookVariantSearchQueryDto {
  @ApiPropertyOptional({ description: 'Search text (barcode or title)', example: 'Atomik' })
  @IsOptional()
  @IsString()
  q?: string;

  @ApiPropertyOptional({ description: 'Maximum results (1–50, default 20)', example: 20 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  @Type(() => Number)
  limit?: number;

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

  @ApiPropertyOptional({ enum: ['book', 'product'], description: 'Filter by item type' })
  @IsOptional()
  @IsIn(['book', 'product'])
  itemType?: 'book' | 'product';

  @ApiPropertyOptional({ enum: ['UZS', 'USD'], description: 'Price currency for POS window', example: 'UZS' })
  @IsOptional()
  @IsIn(['UZS', 'USD'])
  currency?: 'UZS' | 'USD';

  @ApiPropertyOptional({ enum: ['retail', 'sale', 'wholesale'], description: 'Preferred price tier', example: 'sale' })
  @IsOptional()
  @IsIn(['retail', 'sale', 'wholesale'])
  priceTier?: 'retail' | 'sale' | 'wholesale';
}
