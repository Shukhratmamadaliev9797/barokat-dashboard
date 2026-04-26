import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  ArrayUnique,
  IsArray,
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { BOOK_ITEM_TYPES, type BookItemType } from '../../book/entities/book.entity';

const emptyToUndefined = ({ value }: { value: unknown }) =>
  value === '' ? undefined : value;

export class CreateBookCollectionDto {
  @ApiProperty({ example: "Hafta tovarlari", maxLength: 255 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({
    description: 'URL-safe slug. Omit qilinsa name bo`yicha yaratiladi',
    example: 'hafta-tovarlari',
    maxLength: 255,
  })
  @Transform(emptyToUndefined)
  @IsOptional()
  @IsString()
  @MaxLength(255)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'slug must be lowercase, url-safe (letters, digits, hyphens only)',
  })
  slug?: string;

  @ApiPropertyOptional({ example: 'Har haftadagi promo tovarlar ro`yxati' })
  @Transform(emptyToUndefined)
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'Kolleksiya rasmi manzili (/uploads/...)',
    example: '/uploads/collections/hafta-tovarlari/collection-1700000000-ab12cd34.jpg',
    maxLength: 500,
  })
  @Transform(emptyToUndefined)
  @IsOptional()
  @IsString()
  @MaxLength(500)
  imageUrl?: string;

  @ApiPropertyOptional({
    enum: BOOK_ITEM_TYPES,
    default: 'book',
  })
  @IsOptional()
  @IsIn(BOOK_ITEM_TYPES)
  itemType?: BookItemType;

  @ApiPropertyOptional({ example: '2026-04-01T00:00:00.000Z' })
  @Transform(emptyToUndefined)
  @IsOptional()
  @IsDateString()
  startsAt?: string;

  @ApiPropertyOptional({ example: '2026-04-30T23:59:59.000Z' })
  @Transform(emptyToUndefined)
  @IsOptional()
  @IsDateString()
  endsAt?: string;

  @ApiPropertyOptional({ example: 0, default: 0 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  sortOrder?: number;

  @ApiPropertyOptional({
    type: [Number],
    description: 'Collectionga biriktiriladigan bookVariant IDlar',
    example: [101, 102, 103],
  })
  @Type(() => Number)
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  bookVariantIds?: number[];
}
