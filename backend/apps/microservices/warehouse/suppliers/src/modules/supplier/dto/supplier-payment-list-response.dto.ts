import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SupplierPaymentListItemDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty()
  supplierId: number;

  @ApiPropertyOptional()
  supplierName?: string | null;

  @ApiProperty({ enum: ['DEBIT', 'CREDIT'] })
  direction: 'DEBIT' | 'CREDIT';

  @ApiProperty()
  amount: number;

  @ApiProperty()
  currency: string;

  @ApiPropertyOptional()
  paymentMethod?: string | null;

  @ApiProperty({ example: 'supplier_payment' })
  referenceType: 'supplier_payment';

  @ApiProperty()
  transactionDate: Date;

  @ApiPropertyOptional()
  notes?: string | null;

  @ApiProperty()
  createdAt: Date;
}

export class SupplierPaymentListResponseDto {
  @ApiProperty()
  count: number;

  @ApiProperty({ type: () => SupplierPaymentListItemDto, isArray: true })
  results: SupplierPaymentListItemDto[];

  @ApiProperty()
  totalPages: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}

