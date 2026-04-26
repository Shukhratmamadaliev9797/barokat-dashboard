import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

export class CreateSupplierDiscountLineDto {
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

  @ApiProperty({ example: 12 })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  quantity: number;

  @ApiProperty({ example: 25000 })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  oldPrice: number;

  @ApiProperty({ example: 22500 })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  newPrice: number;
}

export class CreateSupplierDiscountDto {
  @ApiProperty({ example: 2 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  supplierId: number;

  @ApiProperty({ example: 18 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  purchaseReceiptId: number;

  @ApiProperty({ example: 5 })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Max(100)
  discountPercent: number;

  @ApiPropertyOptional({ example: 'Asosiy ombor' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  warehouseName?: string;

  @ApiPropertyOptional({ example: '2026-03-13T10:30:00.000Z' })
  @IsOptional()
  @IsDateString()
  discountDate?: string;

  @ApiPropertyOptional({ example: 'Izoh' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;

  @ApiProperty({ type: [CreateSupplierDiscountLineDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateSupplierDiscountLineDto)
  lines: CreateSupplierDiscountLineDto[];
}
