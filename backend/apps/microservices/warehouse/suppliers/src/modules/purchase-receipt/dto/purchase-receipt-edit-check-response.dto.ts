import { ApiProperty } from '@nestjs/swagger';

export class PurchaseReceiptEditCheckResponseDto {
  @ApiProperty()
  editable: boolean;

  @ApiProperty()
  statusAllowed: boolean;

  @ApiProperty()
  hasRelatedDocuments: boolean;

  @ApiProperty()
  hasLotMovements: boolean;

  @ApiProperty()
  transactionLocked: boolean;

  @ApiProperty({ type: [String] })
  reasons: string[];

  @ApiProperty()
  relatedDocumentsCount: number;

  @ApiProperty()
  lotMovementsCount: number;
}

