import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, Min } from 'class-validator';

export class ResolveOnlineDiscountDto {
  @ApiProperty({ example: 123 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  bookVariantId: number;

  @ApiPropertyOptional({
    example: 120000,
    description: 'Agar yuborilsa final narx ham hisoblab qaytadi',
  })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @Min(0)
  basePrice?: number;
}
