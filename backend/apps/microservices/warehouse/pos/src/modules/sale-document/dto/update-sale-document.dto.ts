import { ApiPropertyOptional } from '@nestjs/swagger';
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
  ValidateNested,
} from 'class-validator';
import {
  SALE_DOCUMENT_CURRENCIES,
  SALE_PAYMENT_CHANNELS,
  SALE_PARTY_TYPES,
  SALE_RECEIPT_MODES,
  SALE_TYPES,
  SALE_WALLET_CURRENCIES,
  type SaleDocumentCurrency,
  type SalePaymentChannel,
  type SalePartyType,
  type SaleReceiptMode,
  type SaleType,
  type SaleWalletCurrency,
} from '../helpers/sale-document.enums';
import {
  CreateSaleDocumentLineDto,
  CreateSalePaymentLineDto,
} from './create-sale-document.dto';

export class UpdateSaleDocumentDto {
  @ApiPropertyOptional({ example: 'SAL-2026-0001' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  documentNumber?: string;

  @ApiPropertyOptional({ enum: SALE_TYPES, example: 'retail_cash' })
  @IsOptional()
  @IsIn(SALE_TYPES)
  saleType?: SaleType;

  @ApiPropertyOptional({ enum: SALE_PARTY_TYPES, example: 'customer' })
  @IsOptional()
  @IsIn(SALE_PARTY_TYPES)
  partyType?: SalePartyType;

  @ApiPropertyOptional({ example: 7, nullable: true })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  partyId?: number | null;

  @ApiPropertyOptional({ enum: SALE_DOCUMENT_CURRENCIES, example: 'USD' })
  @IsOptional()
  @IsIn(SALE_DOCUMENT_CURRENCIES)
  currency?: SaleDocumentCurrency;

  @ApiPropertyOptional({ example: 12400 })
  @Type(() => Number)
  @IsOptional()
  @IsPositive()
  exchangeRate?: number;

  @ApiPropertyOptional({ example: 1, nullable: true })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  warehouseId?: number | null;

  @ApiPropertyOptional({ example: 15, nullable: true })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  sellerId?: number | null;

  @ApiPropertyOptional({ enum: SALE_RECEIPT_MODES, example: 'check', nullable: true })
  @IsOptional()
  @IsIn(SALE_RECEIPT_MODES)
  receiptMode?: SaleReceiptMode | null;

  @ApiPropertyOptional({ enum: SALE_PAYMENT_CHANNELS, example: 'terminal', nullable: true })
  @IsOptional()
  @IsIn(SALE_PAYMENT_CHANNELS)
  paymentChannel?: SalePaymentChannel | null;

  @ApiPropertyOptional({ enum: SALE_WALLET_CURRENCIES, example: 'USD', nullable: true })
  @IsOptional()
  @IsIn(SALE_WALLET_CURRENCIES)
  walletCurrency?: SaleWalletCurrency | null;

  @ApiPropertyOptional({ example: 'Updated note', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string | null;

  @ApiPropertyOptional({ example: '2026-04-15', nullable: true })
  @IsOptional()
  @IsDateString()
  dueDate?: string | null;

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
