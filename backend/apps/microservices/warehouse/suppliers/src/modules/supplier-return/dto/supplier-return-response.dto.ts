import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SupplierReturnLineResponseDto {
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
  price: string;

  @ApiProperty()
  lineTotal: string;
}

export class SupplierReturnResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty()
  supplierId: number;

  @ApiProperty()
  warehouseName: string;

  @ApiProperty()
  paymentType: string;

  @ApiProperty()
  returnDate: Date;

  @ApiPropertyOptional()
  exchangeRate?: string;

  @ApiProperty({ enum: ['confirmed'] })
  status: string;

  @ApiProperty()
  totalAmount: string;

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

  @ApiProperty({ type: [SupplierReturnLineResponseDto] })
  lines: SupplierReturnLineResponseDto[];
}

export class SupplierReturnListItemDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty()
  supplierId: number;

  @ApiProperty({ enum: ['confirmed'] })
  status: string;

  @ApiProperty()
  paymentType: string;

  @ApiProperty()
  returnDate: Date;

  @ApiProperty()
  totalAmount: string;

  @ApiProperty()
  createdAt: Date;
}

export class SupplierReturnListResponseDto {
  @ApiProperty({ type: [SupplierReturnListItemDto] })
  data: SupplierReturnListItemDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}
