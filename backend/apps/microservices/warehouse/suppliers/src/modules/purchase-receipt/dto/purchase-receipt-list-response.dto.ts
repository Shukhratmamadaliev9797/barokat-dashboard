import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PurchaseReceiptListItemDto {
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

  @ApiPropertyOptional({ description: 'Supplier name (denormalised for display)' })
  supplierName?: string;

  @ApiPropertyOptional({ description: "Qarz muddati (YYYY-MM-DD)" })
  dueDate?: string;

  @ApiProperty()
  purchaseCurrency: string;

  @ApiProperty({ description: 'Number of active lines in the document' })
  lineCount: number;

  @ApiProperty({ description: 'Sum of quantities across all active lines' })
  totalQuantity: string;

  @ApiProperty({ description: 'Sum of quantity × incomingPrice across all lines' })
  totalAmount: string;

  @ApiProperty()
  createdAt: Date;
}

export class PurchaseReceiptListResponseDto {
  @ApiProperty({ type: [PurchaseReceiptListItemDto] })
  data: PurchaseReceiptListItemDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}
