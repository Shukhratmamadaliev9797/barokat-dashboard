import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateOnlineHeroBannerDto {
  @ApiProperty({
    example: 'https://cdn.example.com/hero-1.jpg',
    description: 'Hero banner rasmi URL manzili',
  })
  @IsString()
  @MaxLength(1000)
  imageUrl: string;

  @ApiPropertyOptional({
    example: '/products/123',
    nullable: true,
    description: 'Banner bosilganda ochiladigan manzil',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  linkUrl?: string;

  @ApiPropertyOptional({
    example: 0,
    default: 0,
    description: 'Carousel ichidagi tartib (kichikroq qiymat oldinda chiqadi)',
  })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

