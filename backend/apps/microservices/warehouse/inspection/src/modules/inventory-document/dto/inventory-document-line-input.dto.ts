import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';

export class InventoryDocumentLineInputDto {
  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  bookVariantId: number;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  countedQuantity: number;

  @ApiPropertyOptional()
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(0)
  systemQuantity?: number;
}
