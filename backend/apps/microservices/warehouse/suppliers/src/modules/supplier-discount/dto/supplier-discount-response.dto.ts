import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SupplierDiscountLineResponseDto {
  @ApiProperty()
  id: number;

  @ApiPropertyOptional()
  bookVariantId?: number;

  @ApiProperty()
  productName: string;

  @ApiPropertyOptional()
  unit?: string;

  @ApiProperty()
  quantity: string;

  @ApiProperty()
  oldPrice: string;

  @ApiProperty()
  newPrice: string;

  @ApiProperty()
  oldLineTotal: string;

  @ApiProperty()
  newLineTotal: string;
}

export class SupplierDiscountResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty()
  supplierId: number;

  @ApiPropertyOptional()
  supplierName?: string;

  @ApiProperty()
  purchaseReceiptId: number;

  @ApiPropertyOptional()
  purchaseReceiptNumber?: string;

  @ApiProperty()
  warehouseName: string;

  @ApiProperty()
  discountDate: Date;

  @ApiProperty()
  purchaseCurrency: string;

  @ApiPropertyOptional()
  exchangeRate?: string;

  @ApiProperty()
  discountPercent: string;

  @ApiProperty()
  oldTotalAmount: string;

  @ApiProperty()
  newTotalAmount: string;

  @ApiProperty()
  discountAmount: string;

  @ApiProperty({ enum: ['confirmed', 'cancelled'] })
  status: string;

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

  @ApiProperty({ type: [SupplierDiscountLineResponseDto] })
  lines: SupplierDiscountLineResponseDto[];
}

export class SupplierDiscountListItemDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty()
  supplierId: number;

  @ApiPropertyOptional()
  supplierName?: string;

  @ApiProperty()
  purchaseReceiptId: number;

  @ApiPropertyOptional()
  purchaseReceiptNumber?: string;

  @ApiProperty()
  discountDate: Date;

  @ApiProperty()
  oldTotalAmount: string;

  @ApiProperty()
  newTotalAmount: string;

  @ApiProperty()
  discountAmount: string;

  @ApiProperty({ enum: ['confirmed', 'cancelled'] })
  status: string;
}

export class SupplierDiscountListResponseDto {
  @ApiProperty({ type: [SupplierDiscountListItemDto] })
  data: SupplierDiscountListItemDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}
