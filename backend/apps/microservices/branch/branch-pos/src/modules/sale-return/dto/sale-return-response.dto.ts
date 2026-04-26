import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  SALE_DOCUMENT_CURRENCIES,
  SALE_PARTY_TYPES,
  SALE_PAYMENT_LINE_METHODS,
} from '../../sale-document/helpers/sale-document.enums';
import {
  SALE_RETURN_MODES,
  SALE_RETURN_RESTOCK_MODES,
  SALE_RETURN_STATUSES,
} from '../helpers/sale-return.enums';

export class SaleReturnLineResponseDto {
  @ApiProperty({ example: 1 })
  id: number;
  @ApiPropertyOptional({ example: 11, nullable: true })
  saleDocumentLineId?: number | null;
  @ApiProperty({ example: 12 })
  bookVariantId: number;
  @ApiProperty({ example: 1 })
  quantity: number;
  @ApiProperty({ example: 55000 })
  refundPrice: number;
  @ApiProperty({ example: 55000 })
  refundTotal: number;
  @ApiProperty({ enum: SALE_RETURN_RESTOCK_MODES, example: 'to_stock' })
  restockMode: string;
}

export class SaleReturnResponseDto {
  @ApiProperty({ example: 1 })
  id: number;
  @ApiProperty({ example: 'RET-2026-0001' })
  documentNumber: string;
  @ApiPropertyOptional({ example: 1, nullable: true })
  saleDocumentId?: number | null;
  @ApiProperty({ enum: SALE_RETURN_MODES, example: 'linked' })
  mode: string;
  @ApiProperty({ enum: SALE_PARTY_TYPES, example: 'customer' })
  partyType: string;
  @ApiPropertyOptional({ example: 7, nullable: true })
  partyId?: number | null;
  @ApiProperty({ enum: SALE_DOCUMENT_CURRENCIES, example: 'UZS' })
  currency: string;
  @ApiProperty({ example: 1 })
  exchangeRate: number;
  @ApiProperty({ example: 55000 })
  refundTotal: number;
  @ApiPropertyOptional({ enum: SALE_PAYMENT_LINE_METHODS, example: 'CASH_UZS', nullable: true })
  refundMethod?: string | null;
  @ApiProperty({ enum: SALE_RETURN_STATUSES, example: 'draft' })
  status: string;
  @ApiPropertyOptional({ example: null, nullable: true })
  approvedBy?: string | null;
  @ApiPropertyOptional({ example: 'Customer returned damaged item', nullable: true })
  reason?: string | null;
  @ApiProperty({ type: () => SaleReturnLineResponseDto, isArray: true })
  lines: SaleReturnLineResponseDto[];
  @ApiProperty({ example: '2026-02-26T10:00:00.000Z' })
  createdAt: Date;
  @ApiProperty({ example: '2026-02-26T10:05:00.000Z' })
  updatedAt: Date;
}

export class SaleReturnListResponseDto {
  @ApiProperty({ example: 10 })
  count: number;
  @ApiProperty({ type: () => SaleReturnResponseDto, isArray: true })
  results: SaleReturnResponseDto[];
  @ApiProperty({ example: 1 })
  page: number;
  @ApiProperty({ example: 20 })
  limit: number;
  @ApiProperty({ example: 1 })
  totalPages: number;
}
