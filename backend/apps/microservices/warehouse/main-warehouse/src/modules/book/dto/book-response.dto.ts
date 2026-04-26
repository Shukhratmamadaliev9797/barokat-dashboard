import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BOOK_ITEM_TYPES, BOOK_UNITS } from '../entities/book.entity';

export class BookResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Atomic Habits' })
  title: string;

  @ApiProperty({ example: 'atomic-habits' })
  slug: string;

  @ApiPropertyOptional({ example: 'Kitob haqida qisqacha ma`lumot' })
  description?: string | null;

  @ApiProperty({ example: 'book', enum: BOOK_ITEM_TYPES })
  itemType: string;

  @ApiPropertyOptional({ example: '20cm x 30cm' })
  marking?: string | null;

  @ApiPropertyOptional({ example: 'dona', enum: BOOK_UNITS })
  unit?: string | null;

  @ApiPropertyOptional({ example: 'Marker 20cm x 30cm' })
  productName?: string | null;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  updatedAt: Date;
}
