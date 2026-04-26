import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class ListOnlineCouponDto {
  @ApiPropertyOptional({
    example: false,
    description: 'true bo‘lsa nofaol kuponlar ham qaytadi',
    default: false,
  })
  @Type(() => Boolean)
  @IsOptional()
  @IsBoolean()
  includeInactive?: boolean;

  @ApiPropertyOptional({
    example: false,
    description: 'Faqat hozir aktiv bo‘lgan kuponlarni qaytarish',
  })
  @Type(() => Boolean)
  @IsOptional()
  @IsBoolean()
  currentlyActive?: boolean;

  @ApiPropertyOptional({ example: 'WELCOME' })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  code?: string;
}
