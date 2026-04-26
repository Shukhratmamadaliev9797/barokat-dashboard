import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateBookVariantInitialReceiptDto {
  @ApiProperty({
    description: 'Purchase receipt quantity',
    minimum: 1,
    example: 100,
  })
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiProperty({ description: 'Supplier price per unit', example: 20000 })
  @IsNumber()
  @Min(0)
  supplierPrice: number;

  @ApiPropertyOptional({
    description: 'Allocated extra cost per unit',
    example: 500,
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  extraCostPerUnit?: number;

  @ApiPropertyOptional({
    description: 'Incoming price per unit (auto if omitted)',
    example: 20500,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  incomingPrice?: number;

  @ApiPropertyOptional({
    description: 'Wholesale markup percent',
    example: 10,
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  wholesalePercent?: number;

  @ApiProperty({ description: 'Wholesale price per unit', example: 24000 })
  @IsNumber()
  @Min(0)
  wholesalePrice: number;

  @ApiProperty({ description: 'Sale price per unit', example: 26000 })
  @IsNumber()
  @Min(0)
  salePrice: number;

  @ApiProperty({ description: 'Retail price per unit', example: 28000 })
  @IsNumber()
  @Min(0)
  retailPrice: number;

  @ApiPropertyOptional({ description: 'Lot number', example: 'LOT-2026-0001' })
  @IsOptional()
  @IsString()
  lotNumber?: string;

  @ApiPropertyOptional({ description: 'Print label for line', default: true })
  @IsOptional()
  @IsBoolean()
  printLabel?: boolean;

  @ApiPropertyOptional({ description: 'Supplier ID', example: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  supplierId?: number;

  @ApiPropertyOptional({
    description: 'Received datetime (ISO)',
    example: '2026-03-02T10:00:00.000Z',
  })
  @IsOptional()
  @IsDateString()
  receivedAt?: string;

  @ApiPropertyOptional({ enum: ['UZS', 'USD'], default: 'UZS' })
  @IsOptional()
  @IsIn(['UZS', 'USD'])
  purchaseCurrency?: string;

  @ApiPropertyOptional({
    description: 'Exchange rate when currency is USD',
    example: 12650,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  exchangeRate?: number;

  @ApiPropertyOptional({
    description: 'Total extra cost for whole document',
    example: 0,
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalExtraCost?: number;

  @ApiPropertyOptional({
    description: 'Operator notes',
    example: 'Purchase receipt was created together with variant creation',
  })
  @IsOptional()
  @IsString()
  notes?: string;
}
