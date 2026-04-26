import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { PUBLISHER_ITEM_TYPES, type PublisherItemType } from '../entities/publisher.entity';

export class CreatePublisherDto {
  @ApiProperty({ example: 'Hilol Nashr' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({
    example: 'https://cdn.example.com/publishers/hilol-nashr.jpg',
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  imageUrl?: string;

  @ApiPropertyOptional({
    example: 'Diniy va ma`rifiy adabiyotlarga ixtisoslashgan nashriyot',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'book', enum: PUBLISHER_ITEM_TYPES, default: 'book' })
  @IsOptional()
  @IsIn(PUBLISHER_ITEM_TYPES)
  itemType?: PublisherItemType;
}
