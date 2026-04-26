import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { INVENTORY_DOCUMENT_STATUSES } from '../entities/inventory-document.entity';

export class InventoryDocumentLiveStateLineDto {
  @ApiProperty()
  lineId: number;

  @ApiProperty()
  bookVariantId: number;

  @ApiProperty()
  code: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  snapshotQuantity: number;

  @ApiProperty()
  deltaQuantity: number;

  @ApiProperty()
  liveSystemQuantity: number;

  @ApiProperty()
  countedQuantity: number;

  @ApiProperty()
  differenceQuantity: number;

  @ApiProperty()
  unitCost: string;

  @ApiProperty()
  differenceAmount: string;
}

export class InventoryDocumentLiveStateSummaryDto {
  @ApiProperty()
  snapshotQuantityTotal: number;

  @ApiProperty()
  deltaQuantityTotal: number;

  @ApiProperty()
  liveSystemQuantityTotal: number;

  @ApiProperty()
  countedQuantityTotal: number;

  @ApiProperty()
  differenceQuantityTotal: number;

  @ApiProperty()
  differencePlusAmount: string;

  @ApiProperty()
  differenceMinusAmount: string;
}

export class InventoryDocumentLiveStateResponseDto {
  @ApiProperty()
  documentId: number;

  @ApiProperty({ enum: INVENTORY_DOCUMENT_STATUSES })
  status: string;

  @ApiProperty()
  warehouseId: number;

  @ApiPropertyOptional()
  inProgressStartedAt?: Date;

  @ApiPropertyOptional()
  snapshotTakenAt?: Date;

  @ApiPropertyOptional()
  lastRecheckAt?: Date;

  @ApiProperty()
  recheckRequired: boolean;

  @ApiProperty({ type: InventoryDocumentLiveStateSummaryDto })
  summary: InventoryDocumentLiveStateSummaryDto;

  @ApiProperty({ type: [InventoryDocumentLiveStateLineDto] })
  lines: InventoryDocumentLiveStateLineDto[];

  @ApiProperty()
  generatedAt: Date;
}
