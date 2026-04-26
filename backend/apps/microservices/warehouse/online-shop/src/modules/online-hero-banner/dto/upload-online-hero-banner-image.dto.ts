import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UploadOnlineHeroBannerImageDto {
  @ApiPropertyOptional({
    example: 'Hero carousel',
    description: 'Upload qilingan rasm uchun ixtiyoriy nom',
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  bannerLabel?: string;
}

