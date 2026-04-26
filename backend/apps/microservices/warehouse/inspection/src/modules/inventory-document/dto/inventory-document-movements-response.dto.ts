import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { INVENTORY_DOCUMENT_STATUSES } from '../entities/inventory-document.entity';

export class InventoryDocumentMovementItemDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  inventoryDocumentLineId: number;

  @ApiProperty()
  bookVariantId: number;

  @ApiProperty()
  code: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  deltaQuantity: number;

  @ApiProperty()
  quantity: number;

  @ApiProperty()
  movementDirection: string;

  @ApiPropertyOptional()
  movementSourceType?: string;

  @ApiPropertyOptional()
  movementSourceId?: number;

  @ApiProperty()
  movedAt: Date;

  @ApiPropertyOptional()
  note?: string;
}

export class InventoryDocumentMovementsResponseDto {
  @ApiProperty()
  documentId: number;

  @ApiProperty()
  documentNumber: string;

  @ApiProperty({ enum: INVENTORY_DOCUMENT_STATUSES })
  status: string;

  @ApiProperty({ type: [InventoryDocumentMovementItemDto] })
  movements: InventoryDocumentMovementItemDto[];

  @ApiProperty()
  generatedAt: Date;
}
