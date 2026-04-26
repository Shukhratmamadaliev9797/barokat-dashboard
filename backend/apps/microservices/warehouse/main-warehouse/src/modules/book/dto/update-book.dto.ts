import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { BOOK_ITEM_TYPES, BOOK_UNITS, type BookItemType, type BookUnit } from '../entities/book.entity';

export class UpdateBookDto {
  @ApiPropertyOptional({ example: 'Atomic Habits' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  @ApiPropertyOptional({ example: 'atomic-habits' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  slug?: string;

  @ApiPropertyOptional({ example: 'Yangilangan tavsif' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'product', enum: BOOK_ITEM_TYPES })
  @IsOptional()
  @IsIn(BOOK_ITEM_TYPES)
  itemType?: BookItemType;

  @ApiPropertyOptional({ example: '20cm x 30cm' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  marking?: string;

  @ApiPropertyOptional({ example: 'dona', enum: BOOK_UNITS })
  @IsOptional()
  @IsIn(BOOK_UNITS)
  unit?: BookUnit;

  @ApiPropertyOptional({ example: 'Marker 20cm x 30cm' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  productName?: string;
}
