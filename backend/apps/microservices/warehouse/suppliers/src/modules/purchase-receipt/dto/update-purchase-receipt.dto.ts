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
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { PAYMENT_METHODS } from '../../financial-transaction/helpers/financial-transaction.enums';
import { CreatePurchaseReceiptLineDto } from './create-purchase-receipt.dto';

/** All fields optional; update follows backend business rules. */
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
    example: 'CASH_UZS',
  })
  @ValidateIf((dto: UpdatePurchaseReceiptDto) => Number(dto.supplierPaymentAmount ?? 0) > 0)
  @IsString()
  @IsIn(PAYMENT_METHODS)
  supplierPaymentMethod?: (typeof PAYMENT_METHODS)[number];

  @ApiPropertyOptional({
    description: "Qolgan qarz uchun to'lov muddati (YYYY-MM-DD)",
    example: '2026-04-30',
  })
  @IsOptional()
  @IsDateString()
  dueDate?: string;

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
