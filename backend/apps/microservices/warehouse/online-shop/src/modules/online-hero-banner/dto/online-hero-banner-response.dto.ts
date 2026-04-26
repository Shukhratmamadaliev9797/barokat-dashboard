import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class OnlineHeroBannerResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'https://cdn.example.com/hero-1.jpg' })
  imageUrl: string;

  @ApiPropertyOptional({ example: '/products/123', nullable: true })
  linkUrl?: string | null;

  @ApiProperty({ example: 0 })
  sortOrder: number;

  @ApiProperty({ example: '2026-04-08T12:00:00.000Z' })
  createdAt: string;

  @ApiProperty({ example: '2026-04-08T12:30:00.000Z' })
  updatedAt: string;
}

