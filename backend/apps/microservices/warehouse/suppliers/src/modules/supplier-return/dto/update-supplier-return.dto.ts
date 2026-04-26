import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { CreateSupplierReturnLineDto } from './create-supplier-return.dto';
import { SUPPLIER_RETURN_PAYMENT_TYPES } from '../entities/supplier-return.entity';

export class UpdateSupplierReturnDto {
  @ApiPropertyOptional({ example: 2 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  supplierId?: number;

  @ApiPropertyOptional({ enum: SUPPLIER_RETURN_PAYMENT_TYPES, example: 'SOM' })
  @IsOptional()
  @IsString()
  @IsIn(SUPPLIER_RETURN_PAYMENT_TYPES)
  paymentType?: (typeof SUPPLIER_RETURN_PAYMENT_TYPES)[number];

  @ApiPropertyOptional({ example: 'Asosiy ombor' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  warehouseName?: string;

  @ApiPropertyOptional({ example: '2026-03-12T10:30:00.000Z' })
  @IsOptional()
  @IsDateString()
  returnDate?: string;

  @ApiPropertyOptional({
    example: 12500,
    description: "Dollar to'lovi bo'lsa kurs",
  })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @IsPositive()
  exchangeRate?: number;

  @ApiPropertyOptional({ example: 'Izoh' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;

  @ApiPropertyOptional({ type: [CreateSupplierReturnLineDto] })
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateSupplierReturnLineDto)
  lines?: CreateSupplierReturnLineDto[];
}
