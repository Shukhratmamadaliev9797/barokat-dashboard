import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';

export class ListOnlineHeroBannerDto {
  @ApiPropertyOptional({
    example: false,
    default: false,
    description: 'true bo‘lsa nofaol (isActive=false) bannerlar ham qaytadi',
  })
  @Type(() => Boolean)
  @IsOptional()
  @IsBoolean()
  includeInactive?: boolean;
}

