import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CATEGORY_ITEM_TYPES } from '../entities/category.entity';

export class CategoryResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Badiiy adabiyot' })
  name: string;

  @ApiProperty({ example: 'badiiy-adabiyot' })
  slug: string;

  @ApiProperty({ example: 'book', enum: CATEGORY_ITEM_TYPES })
  itemType: string;

  @ApiProperty({ example: false })
  isHomeVisible: boolean;

  @ApiPropertyOptional({ example: null, type: Number })
  parentId?: number | null;

  @ApiProperty({ example: '2026-02-20T12:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-20T12:00:00.000Z' })
  updatedAt: Date;

  @ApiPropertyOptional({ type: () => CategoryResponseDto, isArray: true })
  children?: CategoryResponseDto[];
}
