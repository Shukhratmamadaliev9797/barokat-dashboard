import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { INVENTORY_DOCUMENT_STATUSES } from '../entities/inventory-document.entity';

export class InventoryDocumentLineResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  bookVariantId: number;

  @ApiProperty()
  code: string;

  @ApiProperty()
  title: string;

  @ApiPropertyOptional()
  unit?: string;

  @ApiProperty()
  systemQuantity: number;

  @ApiProperty()
  countedQuantity: number;

  @ApiProperty()
  differenceQuantity: number;

  @ApiProperty()
  unitCost: string;

  @ApiProperty()
  differenceAmount: string;
}

export class InventoryDocumentSummaryResponseDto {
  @ApiProperty()
  systemQuantityTotal: number;

  @ApiProperty()
  countedQuantityTotal: number;

  @ApiProperty()
  differenceQuantityTotal: number;

  @ApiProperty()
  differencePlusAmount: string;

  @ApiProperty()
  differenceMinusAmount: string;
}

export class InventoryDocumentResponseDto {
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

  @ApiPropertyOptional()
  responsibleUserId?: number;

  @ApiPropertyOptional()
  responsibleName?: string;

  @ApiPropertyOptional()
  notes?: string;

  @ApiPropertyOptional()
  inProgressStartedAt?: Date;

  @ApiPropertyOptional()
  snapshotTakenAt?: Date;

  @ApiPropertyOptional()
  lastRecheckAt?: Date;

  @ApiProperty()
  recheckRequired: boolean;

  @ApiPropertyOptional()
  confirmedAt?: Date;

  @ApiPropertyOptional()
  confirmedBy?: string;

  @ApiProperty({ type: InventoryDocumentSummaryResponseDto })
  summary: InventoryDocumentSummaryResponseDto;

  @ApiProperty({ type: [InventoryDocumentLineResponseDto] })
  lines: InventoryDocumentLineResponseDto[];

  @ApiProperty()
  createdAt: Date;
}
