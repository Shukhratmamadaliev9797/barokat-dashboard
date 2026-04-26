import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  SALE_DOCUMENT_CURRENCIES,
  SALE_DOCUMENT_STATUSES,
  SALE_PAYMENT_CHANNELS,
  SALE_PARTY_TYPES,
  SALE_PAYMENT_LINE_CURRENCIES,
  SALE_PAYMENT_LINE_METHODS,
  SALE_PRICE_TIERS,
  SALE_RECEIPT_MODES,
  SALE_TYPES,
  SALE_WALLET_CURRENCIES,
} from '../helpers/sale-document.enums';
import {
  SaleDocumentLineResponseDto,
  SalePaymentLineResponseDto,
} from './sale-document-line-payment-response.dto';

export class SaleDocumentResponseDto {
  @ApiProperty({ example: 1 })
  id: number;
  @ApiProperty({ example: 'SAL-2026-0001' })
  documentNumber: string;
  @ApiProperty({ enum: SALE_DOCUMENT_STATUSES, example: 'draft' })
  status: string;
  @ApiProperty({ enum: SALE_TYPES, example: 'retail_cash' })
  saleType: string;
  @ApiProperty({ enum: SALE_PARTY_TYPES, example: 'none' })
  partyType: string;
  @ApiPropertyOptional({ example: 7, nullable: true })
  partyId?: number | null;
  @ApiProperty({ enum: SALE_DOCUMENT_CURRENCIES, example: 'UZS' })
  currency: string;
  @ApiProperty({ example: 1 })
  exchangeRate: number;
  @ApiPropertyOptional({ example: 1, nullable: true })
  warehouseId?: number | null;
  @ApiPropertyOptional({ example: 12, nullable: true })
  sellerId?: number | null;
  @ApiPropertyOptional({ example: 'admin', nullable: true })
  sellerName?: string | null;
  @ApiPropertyOptional({ example: 'Admin', nullable: true })
  sellerFullName?: string | null;
  @ApiPropertyOptional({ example: 'admin', nullable: true })
  createdByName?: string | null;
  @ApiPropertyOptional({ example: 'Ali Valiyev', nullable: true })
  partyName?: string | null;
  @ApiPropertyOptional({ example: 'Ali Valiyev', nullable: true })
  customerName?: string | null;
  @ApiPropertyOptional({ example: 'Ali Valiyev', nullable: true })
  customerFullName?: string | null;
  @ApiPropertyOptional({ example: 'Ali Valiyev', nullable: true })
  clientName?: string | null;
  @ApiPropertyOptional({ enum: SALE_RECEIPT_MODES, nullable: true })
  receiptMode?: string | null;
  @ApiPropertyOptional({ enum: SALE_PAYMENT_CHANNELS, nullable: true })
  paymentChannel?: string | null;
  @ApiPropertyOptional({ enum: SALE_WALLET_CURRENCIES, nullable: true })
  walletCurrency?: string | null;
  @ApiProperty({ example: 110000 })
  subtotal: number;
  @ApiProperty({ example: 5000 })
  discountTotal: number;
  @ApiProperty({ example: 0 })
  taxTotal: number;
  @ApiProperty({ example: 105000 })
  grandTotal: number;
  @ApiProperty({ example: 100000 })
  paidTotal: number;
  @ApiProperty({ example: 5000 })
  debtTotal: number;
  @ApiPropertyOptional({ example: 10, nullable: true })
  totalQuantity?: number;
  @ApiProperty({ example: 0 })
  changeAmount: number;
  @ApiPropertyOptional({ example: 'POS draft', nullable: true })
  notes?: string | null;
  @ApiPropertyOptional({ example: '2026-04-15', nullable: true })
  dueDate?: string | null;
  @ApiPropertyOptional({ example: null, nullable: true })
  confirmedAt?: Date | null;
  @ApiPropertyOptional({ example: null, nullable: true })
  confirmedBy?: string | null;
  @ApiPropertyOptional({ example: null, nullable: true })
  archivedAt?: Date | null;
  @ApiPropertyOptional({ example: null, nullable: true })
  archivedBy?: string | null;
  @ApiPropertyOptional({ example: null, nullable: true })
  archiveNote?: string | null;
  @ApiProperty({ type: () => SaleDocumentLineResponseDto, isArray: true })
  lines: SaleDocumentLineResponseDto[];
  @ApiProperty({ type: () => SalePaymentLineResponseDto, isArray: true })
  payments: SalePaymentLineResponseDto[];
  @ApiProperty({ example: '2026-02-26T10:00:00.000Z' })
  createdAt: Date;
  @ApiProperty({ example: '2026-02-26T10:05:00.000Z' })
  updatedAt: Date;
}

export class SaleDocumentListItemDto {
  @ApiProperty({ example: 1 })
  id: number;
  @ApiProperty({ example: 'SAL-2026-0001' })
  documentNumber: string;
  @ApiProperty({ enum: SALE_DOCUMENT_STATUSES, example: 'draft' })
  status: string;
  @ApiProperty({ enum: SALE_TYPES, example: 'retail_cash' })
  saleType: string;
  @ApiProperty({ enum: SALE_PARTY_TYPES, example: 'none' })
  partyType: string;
  @ApiPropertyOptional({ example: 7, nullable: true })
  partyId?: number | null;
  @ApiProperty({ enum: SALE_DOCUMENT_CURRENCIES, example: 'UZS' })
  currency: string;
  @ApiPropertyOptional({ example: 12, nullable: true })
  sellerId?: number | null;
  @ApiPropertyOptional({ example: 'admin', nullable: true })
  sellerName?: string | null;
  @ApiPropertyOptional({ example: 'Admin', nullable: true })
  sellerFullName?: string | null;
  @ApiPropertyOptional({ example: 'admin', nullable: true })
  createdByName?: string | null;
  @ApiPropertyOptional({ example: 'Ali Valiyev', nullable: true })
  partyName?: string | null;
  @ApiPropertyOptional({ example: 'Ali Valiyev', nullable: true })
  customerName?: string | null;
  @ApiPropertyOptional({ example: 'Ali Valiyev', nullable: true })
  customerFullName?: string | null;
  @ApiPropertyOptional({ example: 'Ali Valiyev', nullable: true })
  clientName?: string | null;
  @ApiPropertyOptional({ enum: SALE_RECEIPT_MODES, nullable: true })
  receiptMode?: string | null;
  @ApiPropertyOptional({ enum: SALE_PAYMENT_CHANNELS, nullable: true })
  paymentChannel?: string | null;
  @ApiPropertyOptional({ enum: SALE_WALLET_CURRENCIES, nullable: true })
  walletCurrency?: string | null;
  @ApiProperty({ example: 105000 })
  grandTotal: number;
  @ApiProperty({ example: 100000 })
  paidTotal: number;
  @ApiProperty({ example: 5000 })
  debtTotal: number;
  @ApiPropertyOptional({ example: 10, nullable: true })
  totalQuantity?: number;
  @ApiPropertyOptional({ example: '2026-04-15', nullable: true })
  dueDate?: string | null;
  @ApiProperty({ example: 2 })
  lineCount: number;
  @ApiProperty({ example: '2026-02-26T10:00:00.000Z' })
  createdAt: Date;
  @ApiProperty({ example: '2026-02-26T10:05:00.000Z' })
  updatedAt: Date;
}

export class SaleDocumentListResponseDto {
  @ApiProperty({ example: 42 })
  count: number;
  @ApiProperty({ type: () => SaleDocumentListItemDto, isArray: true })
  results: SaleDocumentListItemDto[];
  @ApiProperty({ example: 3 })
  totalPages: number;
  @ApiProperty({ example: 1 })
  page: number;
  @ApiProperty({ example: 20 })
  limit: number;
}

export {
  SaleDocumentLineResponseDto,
  SalePaymentLineResponseDto,
} from './sale-document-line-payment-response.dto';
