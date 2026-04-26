import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PurchaseReceiptLineResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  bookVariantId: number;

  @ApiPropertyOptional()
  lotNumber?: string;

  @ApiProperty()
  quantity: number;

  @ApiProperty()
  purchaseCurrency: string;

  @ApiPropertyOptional()
  exchangeRate?: string;

  @ApiProperty()
  supplierPrice: string;

  @ApiProperty()
  extraCostPerUnit: string;

  @ApiProperty()
  incomingPrice: string;

  @ApiProperty()
  wholesalePercent: string;

  @ApiProperty()
  wholesalePrice: string;

  @ApiProperty()
  salePrice: string;

  @ApiProperty()
  retailPrice: string;

  @ApiProperty()
  printLabel: boolean;
}

export class PurchaseReceiptResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty({ enum: ['confirmed', 'cancelled'] })
  status: string;

  @ApiPropertyOptional({ type: Number })
  supplierId?: number;

  @ApiProperty({ example: 1 })
  warehouseId: number;

  @ApiProperty()
  receivedAt: Date;

  @ApiProperty()
  purchaseCurrency: string;

  @ApiPropertyOptional()
  exchangeRate?: string;

  @ApiProperty()
  totalExtraCost: string;

  @ApiPropertyOptional()
  supplierPaymentAmount?: string;

  @ApiPropertyOptional()
  supplierPaymentMethod?: string;

  @ApiPropertyOptional()
  notes?: string;

  @ApiPropertyOptional()
  confirmedAt?: Date;

  @ApiPropertyOptional()
  confirmedBy?: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ type: [PurchaseReceiptLineResponseDto] })
  lines: PurchaseReceiptLineResponseDto[];
}
