import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  SALE_PAYMENT_LINE_CURRENCIES,
  SALE_PAYMENT_LINE_METHODS,
  SALE_PRICE_TIERS,
} from '../helpers/sale-document.enums';

export class SaleDocumentLineResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 12 })
  bookVariantId: number;

  @ApiPropertyOptional({ example: '9789999999999', nullable: true })
  barcodeSnapshot?: string | null;

  @ApiPropertyOptional({ example: 'Atomik odatlar', nullable: true })
  titleSnapshot?: string | null;

  @ApiProperty({ example: 2 })
  quantity: number;

  @ApiProperty({ example: 55000 })
  unitPrice: number;

  @ApiProperty({ example: 5000 })
  lineDiscount: number;

  @ApiProperty({ example: 105000 })
  lineTotal: number;

  @ApiProperty({ enum: SALE_PRICE_TIERS, example: 'retail' })
  priceTier: string;

  @ApiPropertyOptional({ example: null, nullable: true })
  costPriceFifo?: number | null;

  @ApiPropertyOptional({ example: null, nullable: true })
  profitAmount?: number | null;

  @ApiProperty({ example: false })
  isReturned: boolean;

  @ApiProperty({ example: 0 })
  returnedQuantity: number;

  @ApiProperty({ example: 0 })
  reservedQuantity: number;
}

export class SalePaymentLineResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ enum: SALE_PAYMENT_LINE_METHODS, example: 'CASH_UZS' })
  method: string;

  @ApiProperty({ enum: SALE_PAYMENT_LINE_CURRENCIES, example: 'UZS' })
  currency: string;

  @ApiProperty({ example: 100000 })
  amount: number;

  @ApiProperty({ example: 1 })
  exchangeRate: number;

  @ApiProperty({ example: 100000 })
  amountInUzs: number;

  @ApiPropertyOptional({ example: 'terminal-001', nullable: true })
  externalRef?: string | null;

  @ApiPropertyOptional({ example: 'Card payment line', nullable: true })
  notes?: string | null;
}
