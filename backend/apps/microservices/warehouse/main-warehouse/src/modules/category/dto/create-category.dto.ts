import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import {
  CATEGORY_ITEM_TYPES,
  type CategoryItemType,
} from '../entities/category.entity';

const emptyToUndefined = ({ value }: { value: unknown }) =>
  value === '' ? undefined : value;

export class CreateCategoryDto {
  @ApiProperty({
    description: 'Category name',
    maxLength: 255,
    example: 'Badiiy adabiyot',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({
    description: 'URL-safe slug. If omitted, generated from name.',
    maxLength: 255,
    example: 'badiiy-adabiyot',
  })
  @Transform(emptyToUndefined)
  @IsOptional()
  @IsString()
  @MaxLength(255)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'slug must be lowercase, url-safe (letters, digits, hyphens only)',
  })
  slug?: string;

  @ApiPropertyOptional({
    description: 'Parent category id (omit for root category)',
    type: Number,
  })
  @Transform(({ value }) =>
    value === '' || value === null ? undefined : Number(value),
  )
  @IsOptional()
  @IsInt()
  parentId?: number;

  @ApiPropertyOptional({
    description: 'Category type',
    enum: CATEGORY_ITEM_TYPES,
    example: 'book',
    default: 'book',
  })
  @IsOptional()
  @IsIn(CATEGORY_ITEM_TYPES)
  itemType?: CategoryItemType;

  @ApiPropertyOptional({
    description: 'Show category in online home page extra section',
    example: true,
    default: false,
  })
  @Transform(({ value }) => {
    if (value === '' || value === null || value === undefined) return undefined;
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') return value.toLowerCase() === 'true';
    return Boolean(value);
  })
  @IsOptional()
  @IsBoolean()
  isHomeVisible?: boolean;
}
