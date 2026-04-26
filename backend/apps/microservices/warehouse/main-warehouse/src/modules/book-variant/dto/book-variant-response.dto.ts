import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BOOK_COVER_TYPES } from '../entities/book-variant.entity';

export class BookVariantResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: '1001' })
  variantNumber: string;

  @ApiProperty({ example: 1 })
  bookId: number;

  @ApiPropertyOptional({ example: 1 })
  authorId?: number | null;

  @ApiPropertyOptional({ example: 1 })
  publisherId?: number | null;

  @ApiPropertyOptional({ example: 1 })
  categoryId?: number | null;

  @ApiPropertyOptional({ example: 2 })
  subCategoryId?: number | null;

  @ApiPropertyOptional({ example: 'yumshoq', enum: BOOK_COVER_TYPES })
  coverType?: string | null;

  @ApiPropertyOptional({ example: 1 })
  writtenLanguageId?: number | null;

  @ApiPropertyOptional({ example: 2 })
  contentLanguageId?: number | null;

  @ApiPropertyOptional({ example: 'A5' })
  format?: string | null;

  @ApiProperty({ example: 'AB-00001' })
  code: string;

  @ApiPropertyOptional({ example: '9789999999999' })
  barcode?: string | null;

  @ApiPropertyOptional({ example: 'book_barcode' })
  barcodeType?: string | null;

  @ApiPropertyOptional({ example: 320 })
  pageCount?: number | null;

  @ApiProperty({ example: false })
  isNewBook: boolean;

  @ApiProperty({ example: false })
  hideFromWebApp: boolean;

  @ApiProperty({ example: false })
  isBestSeller: boolean;

  @ApiPropertyOptional({ example: 5 })
  warningQuantity?: number | null;

  @ApiPropertyOptional({
    example: ['https://cdn.example.com/books/atomic-habits-1.jpg'],
  })
  imageUrls?: string[] | null;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  updatedAt: Date;
}
