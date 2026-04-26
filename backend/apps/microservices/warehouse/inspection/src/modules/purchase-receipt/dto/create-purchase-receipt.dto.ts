import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { PAYMENT_METHODS } from '../../financial-transaction/helpers/financial-transaction.enums';

export class CreatePurchaseReceiptLineDto {
  @ApiProperty({ description: 'Book variant ID' })
  @IsInt()
  bookVariantId: number;

  @ApiPropertyOptional({
    description: 'Lot number (auto-generated from date if blank)',
  })
  @IsOptional()
  @IsString()
  lotNumber?: string;

  // Backward-compatible alias for older frontend payloads.
  @ApiPropertyOptional({ description: 'Deprecated alias for lotNumber' })
  @IsOptional()
  @IsString()
  batchNumber?: string;

  @ApiProperty({ description: 'Quantity', minimum: 1 })
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiProperty({ description: 'Supplier price per unit in document currency' })
  @IsNumber()
  @Min(0)
  supplierPrice: number;

  @ApiPropertyOptional({
    description: 'Allocated extra cost per unit',
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  extraCostPerUnit?: number;

  @ApiProperty({
    description: 'Incoming price = supplierPrice + extraCostPerUnit',
  })
  @IsNumber()
  @Min(0)
  incomingPrice: number;

  @ApiPropertyOptional({ description: 'Wholesale markup percent', default: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  wholesalePercent?: number;

  @ApiProperty({ description: 'Wholesale price per unit' })
  @IsNumber()
  @Min(0)
  wholesalePrice: number;

  @ApiProperty({ description: 'Sale price per unit' })
  @IsNumber()
  @Min(0)
  salePrice: number;

  @ApiProperty({ description: 'Retail price per unit' })
  @IsNumber()
  @Min(0)
  retailPrice: number;

  @ApiPropertyOptional({
    description: 'Whether to print a label for this line',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  printLabel?: boolean;
}

export class CreatePurchaseReceiptDto {
  @ApiPropertyOptional({
    description: 'Override auto-generated document number (KRM-YYYY-NNNN)',
  })
  @IsOptional()
  @IsString()
  documentNumber?: string;

  @ApiProperty({ description: 'Supplier ID', type: Number })
  @IsInt()
  supplierId: number;

  @ApiPropertyOptional({
    description: 'Main warehouse/source ID',
    example: 1,
    default: 1,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  warehouseId?: number;

  @ApiProperty({
    description: 'Date/time goods were received',
    example: '2024-01-01T10:00:00Z',
  })
  @IsDateString()
  receivedAt: string;

  @ApiPropertyOptional({
    enum: ['UZS', 'USD'],
    default: 'UZS',
    description: 'Purchase currency',
  })
  @IsOptional()
  @IsIn(['UZS', 'USD'])
  purchaseCurrency?: string;

  @ApiPropertyOptional({
    description: 'UZS per 1 USD — required when purchaseCurrency is USD',
    type: Number,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  exchangeRate?: number;

  @ApiPropertyOptional({
    description: 'Total extra cost (delivery, transport, etc.)',
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalExtraCost?: number;

  @ApiPropertyOptional({
    description: 'Upfront payment to supplier for this receipt',
    example: 700000,
    type: Number,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  supplierPaymentAmount?: number;

  @ApiPropertyOptional({
    description: 'Payment method for upfront supplier payment',
    enum: PAYMENT_METHODS,
    example: 'CASH_UZS',
  })
  @ValidateIf(
    (dto: CreatePurchaseReceiptDto) =>
      Number(dto.supplierPaymentAmount ?? 0) > 0,
  )
  @IsString()
  @IsIn(PAYMENT_METHODS)
  supplierPaymentMethod?: (typeof PAYMENT_METHODS)[number];

  @ApiPropertyOptional({ description: 'Operator notes' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({
    type: [CreatePurchaseReceiptLineDto],
    description: 'Document line items',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreatePurchaseReceiptLineDto)
  lines: CreatePurchaseReceiptLineDto[];
}
