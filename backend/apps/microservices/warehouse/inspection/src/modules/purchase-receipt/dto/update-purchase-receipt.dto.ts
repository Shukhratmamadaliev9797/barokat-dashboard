import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { PAYMENT_METHODS } from '../../financial-transaction/helpers/financial-transaction.enums';
import { CreatePurchaseReceiptLineDto } from './create-purchase-receipt.dto';

/** All fields optional; update is only allowed when document status is 'confirmed'. */
export class UpdatePurchaseReceiptDto {
  @ApiPropertyOptional({ description: 'Override document number' })
  @IsOptional()
  @IsString()
  documentNumber?: string;

  @ApiPropertyOptional({ description: 'Supplier ID', type: Number })
  @IsOptional()
  @IsInt()
  supplierId?: number;

  @ApiPropertyOptional({ description: 'Main warehouse/source ID', example: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  warehouseId?: number;

  @ApiPropertyOptional({ example: '2024-01-01T10:00:00Z' })
  @IsOptional()
  @IsDateString()
  receivedAt?: string;

  @ApiPropertyOptional({ enum: ['UZS', 'USD'] })
  @IsOptional()
  @IsIn(['UZS', 'USD'])
  purchaseCurrency?: string;

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  @IsNumber()
  @Min(0)
  exchangeRate?: number;

  @ApiPropertyOptional({ type: Number, default: 0 })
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
    example: 'TRANSFER',
  })
  @IsOptional()
  @IsString()
  @IsIn(PAYMENT_METHODS)
  supplierPaymentMethod?: (typeof PAYMENT_METHODS)[number];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({
    type: [CreatePurchaseReceiptLineDto],
    description: 'Replace all lines (existing lines are soft-deleted)',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreatePurchaseReceiptLineDto)
  lines?: CreatePurchaseReceiptLineDto[];
}
