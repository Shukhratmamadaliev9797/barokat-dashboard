import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';
import {
  INVENTORY_DOCUMENT_STATUSES,
  type InventoryDocumentStatus,
} from '../entities/inventory-document.entity';

export class InventoryDocumentQueryDto {
  @ApiPropertyOptional({ default: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ default: 20, maximum: 100 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 20;

  @ApiPropertyOptional({ enum: INVENTORY_DOCUMENT_STATUSES })
  @IsOptional()
  @IsIn(INVENTORY_DOCUMENT_STATUSES)
  status?: InventoryDocumentStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(({ value }) => (value == null ? undefined : Number(value)))
  warehouseId?: number;
}
