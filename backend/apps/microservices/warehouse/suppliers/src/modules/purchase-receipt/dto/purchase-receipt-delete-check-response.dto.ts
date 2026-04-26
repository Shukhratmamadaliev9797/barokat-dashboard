import { ApiProperty } from '@nestjs/swagger';

export class PurchaseReceiptDeleteCheckResponseDto {
  @ApiProperty()
  deletable: boolean;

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

