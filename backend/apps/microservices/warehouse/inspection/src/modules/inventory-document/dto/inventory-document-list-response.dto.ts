import { ApiProperty } from '@nestjs/swagger';
import { INVENTORY_DOCUMENT_STATUSES } from '../entities/inventory-document.entity';

export class InventoryDocumentListItemDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty({ enum: INVENTORY_DOCUMENT_STATUSES })
  status: string;

  @ApiProperty()
  warehouseId: number;

  @ApiProperty()
  countedAt: Date;

  @ApiProperty()
  lineCount: number;

  @ApiProperty()
  differenceQuantityTotal: number;

  @ApiProperty()
  differenceAmountTotal: string;

  @ApiProperty()
  createdAt: Date;
}

export class InventoryDocumentListResponseDto {
  @ApiProperty({ type: [InventoryDocumentListItemDto] })
  data: InventoryDocumentListItemDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}
