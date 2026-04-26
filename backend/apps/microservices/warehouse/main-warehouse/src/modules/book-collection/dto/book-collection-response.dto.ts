import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BOOK_ITEM_TYPES } from '../../book/entities/book.entity';

export class BookCollectionItemResponseDto {
  @ApiProperty({ example: 1001 })
  id: number;

  @ApiProperty({ example: 501 })
  bookVariantId: number;

  @ApiProperty({ example: 12 })
  sortOrder: number;
}

export class BookCollectionResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: "Hafta tovarlari" })
  name: string;

  @ApiProperty({ example: 'hafta-tovarlari' })
  slug: string;

  @ApiPropertyOptional({ example: 'Har haftalik promo vitrina' })
  description?: string | null;

  @ApiPropertyOptional({
    example: '/uploads/collections/hafta-tovarlari/collection-1700000000-ab12cd34.jpg',
  })
  imageUrl?: string | null;

  @ApiProperty({ enum: BOOK_ITEM_TYPES, example: 'book' })
  itemType: string;

  @ApiPropertyOptional({ example: '2026-04-01T00:00:00.000Z' })
  startsAt?: Date | null;

  @ApiPropertyOptional({ example: '2026-04-30T23:59:59.000Z' })
  endsAt?: Date | null;

  @ApiProperty({ example: 0 })
  sortOrder: number;

  @ApiProperty({ example: true })
  isActiveNow: boolean;

  @ApiProperty({ example: 3 })
  itemCount: number;

  @ApiProperty({ type: BookCollectionItemResponseDto, isArray: true })
  items: BookCollectionItemResponseDto[];

  @ApiProperty({ example: '2026-04-06T09:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-04-06T09:00:00.000Z' })
  updatedAt: Date;
}
