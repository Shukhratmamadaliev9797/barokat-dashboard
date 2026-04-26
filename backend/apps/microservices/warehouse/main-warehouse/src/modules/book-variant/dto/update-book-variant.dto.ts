import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import {
  BOOK_COVER_TYPES,
  type BookCoverType,
} from '../entities/book-variant.entity';

export class UpdateBookVariantDto {
  @ApiPropertyOptional({ example: 'yumshoq', enum: BOOK_COVER_TYPES })
  @IsOptional()
  @IsIn(BOOK_COVER_TYPES)
  coverType?: BookCoverType;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  bookId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  authorId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  publisherId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  categoryId?: number;

  @ApiPropertyOptional({ example: 2 })
  @IsOptional()
  @IsInt()
  @Min(1)
  subCategoryId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  writtenLanguageId?: number;

  @ApiPropertyOptional({ example: 2 })
  @IsOptional()
  @IsInt()
  @Min(1)
  contentLanguageId?: number;

  @ApiPropertyOptional({ example: 'A5' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  format?: string;

  @ApiPropertyOptional({ example: 'AB-00001' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  code?: string;

  @ApiPropertyOptional({ example: '9789999999999' })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  barcode?: string;

  @ApiPropertyOptional({
    example: 'book_barcode',
    enum: ['book_barcode', 'no_barcode'],
  })
  @IsOptional()
  @IsString()
  @IsIn(['book_barcode', 'no_barcode'])
  barcodeType?: string;

  @ApiPropertyOptional({ example: 320 })
  @IsOptional()
  @IsInt()
  @Min(1)
  pageCount?: number;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  isNewBook?: boolean;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  hideFromWebApp?: boolean;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  isBestSeller?: boolean;

  @ApiPropertyOptional({ example: 5 })
  @IsOptional()
  @IsInt()
  @Min(0)
  warningQuantity?: number;

  @ApiPropertyOptional({
    example: ['https://cdn.example.com/books/atomic-habits-1.jpg'],
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @MaxLength(500, { each: true })
  imageUrls?: string[];
}
