import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class UpdateOnlineHeroBannerDto {
  @ApiPropertyOptional({
    example: 'https://cdn.example.com/hero-1-updated.jpg',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  imageUrl?: string;

  @ApiPropertyOptional({
    example: '/categories/new',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  linkUrl?: string | null;

  @ApiPropertyOptional({ example: 2 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

