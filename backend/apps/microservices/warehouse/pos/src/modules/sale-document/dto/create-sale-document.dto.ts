import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsIn,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  SALE_DOCUMENT_CURRENCIES,
  SALE_PAYMENT_CHANNELS,
  SALE_PARTY_TYPES,
  SALE_PAYMENT_LINE_CURRENCIES,
  SALE_PAYMENT_LINE_METHODS,
  SALE_RECEIPT_MODES,
  SALE_PRICE_TIERS,
  SALE_TYPES,
  SALE_WALLET_CURRENCIES,
  type SaleDocumentCurrency,
  type SalePaymentChannel,
  type SalePartyType,
  type SalePaymentLineCurrency,
  type SalePaymentLineMethod,
  type SalePriceTier,
  type SaleReceiptMode,
  type SaleType,
  type SaleWalletCurrency,
} from '../helpers/sale-document.enums';

export class CreateSaleDocumentLineDto {
  @ApiProperty({ example: 12 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  bookVariantId: number;

  @ApiPropertyOptional({ example: '9789999999999' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  barcodeSnapshot?: string;

  @ApiPropertyOptional({ example: 'Atomik odatlar' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  titleSnapshot?: string;

  @ApiProperty({ example: 2 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiProperty({ example: 55000 })
  @Type(() => Number)
  @IsPositive()
  unitPrice: number;

  @ApiPropertyOptional({ example: 5000, default: 0 })
  @Type(() => Number)
  @IsOptional()
  @Min(0)
  lineDiscount?: number;

  @ApiPropertyOptional({ enum: SALE_PRICE_TIERS, example: 'retail' })
  @IsOptional()
  @IsIn(SALE_PRICE_TIERS)
  priceTier?: SalePriceTier;
}

export class CreateSalePaymentLineDto {
  @ApiProperty({ enum: SALE_PAYMENT_LINE_METHODS, example: 'CASH_UZS' })
  @IsIn(SALE_PAYMENT_LINE_METHODS)
  method: SalePaymentLineMethod;

  @ApiProperty({ enum: SALE_PAYMENT_LINE_CURRENCIES, example: 'UZS' })
  @IsIn(SALE_PAYMENT_LINE_CURRENCIES)
  currency: SalePaymentLineCurrency;

  @ApiProperty({ example: 100000 })
  @Type(() => Number)
  @IsPositive()
  amount: number;

  @ApiPropertyOptional({ example: 12400, description: 'Required for USD payments' })
  @Type(() => Number)
  @IsOptional()
  @IsPositive()
  exchangeRate?: number;

  @ApiPropertyOptional({ example: 'terminal-001' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  externalRef?: string;

  @ApiPropertyOptional({ example: 'Card payment line' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;
}

export class CreateSaleDocumentDto {
  @ApiPropertyOptional({ example: 'SAL-2026-0001' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  documentNumber?: string;

  @ApiPropertyOptional({ enum: SALE_TYPES, example: 'retail_cash' })
  @IsOptional()
  @IsIn(SALE_TYPES)
  saleType?: SaleType;

  @ApiPropertyOptional({ enum: SALE_PARTY_TYPES, example: 'none' })
  @IsOptional()
  @IsIn(SALE_PARTY_TYPES)
  partyType?: SalePartyType;

  @ApiPropertyOptional({ example: 7, nullable: true })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  partyId?: number;

  @ApiPropertyOptional({ enum: SALE_DOCUMENT_CURRENCIES, example: 'UZS' })
  @IsOptional()
  @IsIn(SALE_DOCUMENT_CURRENCIES)
  currency?: SaleDocumentCurrency;

  @ApiPropertyOptional({ example: 12400, description: 'Required for USD sale' })
  @Type(() => Number)
  @IsOptional()
  @IsPositive()
  exchangeRate?: number;

  @ApiPropertyOptional({ example: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  warehouseId?: number;

  @ApiPropertyOptional({ example: 12, description: 'Assigned seller (user) ID' })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  sellerId?: number;

  @ApiPropertyOptional({ enum: SALE_RECEIPT_MODES, example: 'check' })
  @IsOptional()
  @IsIn(SALE_RECEIPT_MODES)
  receiptMode?: SaleReceiptMode;

  @ApiPropertyOptional({ enum: SALE_PAYMENT_CHANNELS, example: 'cash' })
  @IsOptional()
  @IsIn(SALE_PAYMENT_CHANNELS)
  paymentChannel?: SalePaymentChannel;

  @ApiPropertyOptional({ enum: SALE_WALLET_CURRENCIES, example: 'USD' })
  @IsOptional()
  @IsIn(SALE_WALLET_CURRENCIES)
  walletCurrency?: SaleWalletCurrency;

  @ApiPropertyOptional({ example: 'POS draft' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;

  @ApiPropertyOptional({ example: '2026-04-15', description: "To'lov muddati (qarz bo'lsa)" })
  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @ApiPropertyOptional({ type: () => CreateSaleDocumentLineDto, isArray: true })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSaleDocumentLineDto)
  lines?: CreateSaleDocumentLineDto[];

  @ApiPropertyOptional({ type: () => CreateSalePaymentLineDto, isArray: true })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSalePaymentLineDto)
  payments?: CreateSalePaymentLineDto[];
}
