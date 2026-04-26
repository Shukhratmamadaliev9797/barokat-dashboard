import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { BOOK_ITEM_TYPES, BOOK_UNITS, type BookItemType, type BookUnit } from '../entities/book.entity';

export class CreateBookDto {
  @ApiProperty({ example: 'Atomic Habits' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiPropertyOptional({ example: 'atomic-habits' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  slug?: string;

  @ApiPropertyOptional({ example: 'Kitob haqida qisqacha ma`lumot' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'book', enum: BOOK_ITEM_TYPES, default: 'book' })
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
