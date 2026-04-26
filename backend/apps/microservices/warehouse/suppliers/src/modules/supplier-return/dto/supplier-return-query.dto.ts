import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsPositive, Max } from 'class-validator';
import { SUPPLIER_RETURN_STATUSES } from '../entities/supplier-return.entity';

export class SupplierReturnQueryDto {
  @ApiPropertyOptional({ example: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  page?: number = 1;

  @ApiPropertyOptional({ example: 20 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  @Max(100)
  limit?: number = 20;

  @ApiPropertyOptional({ example: 2 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  supplierId?: number;

  @ApiPropertyOptional({ enum: SUPPLIER_RETURN_STATUSES, example: 'confirmed' })
  @IsOptional()
  @IsIn(SUPPLIER_RETURN_STATUSES)
  status?: (typeof SUPPLIER_RETURN_STATUSES)[number];
}

