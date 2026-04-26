import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { PUBLISHER_ITEM_TYPES, type PublisherItemType } from '../entities/publisher.entity';

export class UpdatePublisherDto {
  @ApiPropertyOptional({ example: 'Hilol Nashr' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;

  @ApiPropertyOptional({
    example: 'https://cdn.example.com/publishers/hilol-nashr.jpg',
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  imageUrl?: string;

  @ApiPropertyOptional({ example: 'Yangilangan tavsif' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'book', enum: PUBLISHER_ITEM_TYPES })
  @IsOptional()
  @IsIn(PUBLISHER_ITEM_TYPES)
  itemType?: PublisherItemType;
}
