import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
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
  SALE_PARTY_TYPES,
  SALE_PAYMENT_LINE_METHODS,
  type SaleDocumentCurrency,
  type SalePartyType,
} from '../../sale-document/helpers/sale-document.enums';
import {
  SALE_RETURN_MODES,
  SALE_RETURN_RESTOCK_MODES,
  type SaleReturnMode,
  type SaleReturnRestockMode,
} from '../helpers/sale-return.enums';

export class CreateSaleReturnLineDto {
  @ApiPropertyOptional({ example: 11, nullable: true })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  saleDocumentLineId?: number;

  @ApiProperty({ example: 12 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  bookVariantId: number;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiProperty({ example: 55000 })
  @Type(() => Number)
  @IsPositive()
  refundPrice: number;

  @ApiPropertyOptional({ enum: SALE_RETURN_RESTOCK_MODES, example: 'to_stock' })
  @IsOptional()
  @IsIn(SALE_RETURN_RESTOCK_MODES)
  restockMode?: SaleReturnRestockMode;
}

export class CreateSaleReturnDto {
  @ApiPropertyOptional({ example: 'RET-2026-0001' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  documentNumber?: string;

  @ApiPropertyOptional({ example: 1, nullable: true })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  saleDocumentId?: number;

  @ApiPropertyOptional({ enum: SALE_RETURN_MODES, example: 'linked' })
  @IsOptional()
  @IsIn(SALE_RETURN_MODES)
  mode?: SaleReturnMode;

  @ApiPropertyOptional({ enum: SALE_PARTY_TYPES, example: 'customer' })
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

  @ApiPropertyOptional({ example: 12400, description: 'Required for USD' })
  @Type(() => Number)
  @IsOptional()
  @IsPositive()
  exchangeRate?: number;

  @ApiPropertyOptional({ enum: SALE_PAYMENT_LINE_METHODS, example: 'CASH_UZS' })
  @IsOptional()
  @IsIn(SALE_PAYMENT_LINE_METHODS)
  refundMethod?: string;

  @ApiPropertyOptional({ example: 'Customer returned damaged item' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  reason?: string;

  @ApiProperty({ type: () => CreateSaleReturnLineDto, isArray: true })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSaleReturnLineDto)
  lines: CreateSaleReturnLineDto[];
}
