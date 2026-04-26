import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PUBLISHER_ITEM_TYPES } from '../entities/publisher.entity';

export class PublisherResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Hilol Nashr' })
  name: string;

  @ApiPropertyOptional({
    example: 'https://cdn.example.com/publishers/hilol-nashr.jpg',
  })
  imageUrl?: string | null;

  @ApiPropertyOptional({
    example: 'Diniy va ma`rifiy adabiyotlarga ixtisoslashgan nashriyot',
  })
  description?: string | null;

  @ApiProperty({ example: 'book', enum: PUBLISHER_ITEM_TYPES })
  itemType: string;

  @ApiProperty({ example: '2026-02-20T12:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-20T12:00:00.000Z' })
  updatedAt: Date;
}
