import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, Min } from 'class-validator';

export class ListOnlineDiscountDto {
  @ApiPropertyOptional({
    example: false,
    description: 'true bo‘lsa nofaol chegirmalar ham qaytadi',
    default: false,
  })
  @Type(() => Boolean)
  @IsOptional()
  @IsBoolean()
  includeInactive?: boolean;

  @ApiPropertyOptional({ example: 123, description: 'Filter by variant ID' })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  bookVariantId?: number;

  @ApiPropertyOptional({
    example: false,
    description: 'Faqat hozir aktiv bo‘lgan chegirmalarni qaytarish',
  })
  @Type(() => Boolean)
  @IsOptional()
  @IsBoolean()
  currentlyActive?: boolean;
}
