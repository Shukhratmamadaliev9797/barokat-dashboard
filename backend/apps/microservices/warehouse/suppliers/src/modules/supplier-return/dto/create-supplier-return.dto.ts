import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { SUPPLIER_RETURN_PAYMENT_TYPES } from '../entities/supplier-return.entity';

export class CreateSupplierReturnLineDto {
  @ApiPropertyOptional({ example: 101 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  bookVariantId?: number;

  @ApiProperty({ example: 'Kitob nomi' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(400)
  productName: string;

  @ApiPropertyOptional({ example: 'dona' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  unit?: string;

  @ApiProperty({ example: 3 })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  quantity: number;

  @ApiProperty({ example: 15000 })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  price: number;
}

export class CreateSupplierReturnDto {
  @ApiProperty({ example: 2 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  supplierId: number;

  @ApiProperty({ enum: SUPPLIER_RETURN_PAYMENT_TYPES, example: 'SOM' })
  @IsString()
  @IsIn(SUPPLIER_RETURN_PAYMENT_TYPES)
  paymentType: (typeof SUPPLIER_RETURN_PAYMENT_TYPES)[number];

  @ApiPropertyOptional({ example: 'Asosiy ombor' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  warehouseName?: string;

  @ApiPropertyOptional({ example: '2026-03-12T10:30:00.000Z' })
  @IsOptional()
  @IsDateString()
  returnDate?: string;

  @ApiPropertyOptional({ example: 12500, description: 'Dollar to\'lovi bo\'lsa kurs' })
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

  @ApiProperty({ type: [CreateSupplierReturnLineDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateSupplierReturnLineDto)
  lines: CreateSupplierReturnLineDto[];
}

