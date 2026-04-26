import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class StockLotResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1 })
  bookVariantId: number;

  @ApiProperty({ example: 120 })
  quantity: number;

  @ApiProperty({ example: '55000.00' })
  costPrice: string;

  @ApiProperty({ example: '62000.00' })
  wholesalePrice: string;

  @ApiProperty({ example: '70000.00' })
  salePrice: string;

  @ApiProperty({ example: '79000.00' })
  retailPrice: string;

  @ApiPropertyOptional({ example: 'LOT-2026-001' })
  lotNumber?: string | null;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  receivedAt: Date;

  @ApiPropertyOptional({ example: 1 })
  supplierId?: number | null;

  @ApiPropertyOptional({ example: 10 })
  purchaseReceiptId?: number | null;

  @ApiPropertyOptional({ example: 1 })
  ownerWarehouseId?: number | null;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  updatedAt: Date;
}
