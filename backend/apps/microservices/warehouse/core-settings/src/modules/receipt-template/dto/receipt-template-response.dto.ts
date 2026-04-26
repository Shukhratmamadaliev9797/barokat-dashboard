import { ApiProperty } from '@nestjs/swagger';

export class ReceiptTemplateResponseDto {
  @ApiProperty({ example: 1 })
  warehouseId: number;

  @ApiProperty({ example: 'Barakot Book' })
  storeName: string;

  @ApiProperty({ example: 'Xaridingiz uchun rahmat!' })
  footerText: string;

  @ApiProperty({ example: true })
  showQr: boolean;

  @ApiProperty({ example: true })
  showSeller: boolean;

  @ApiProperty({ example: true })
  showParty: boolean;

  @ApiProperty({ example: '+998 90 123 45 67' })
  storePhone: string;

  @ApiProperty({ example: 'Toshkent sh., Chilonzor' })
  storeAddress: string;

  @ApiProperty({ example: '80mm' })
  paperSize: string;

  @ApiProperty({ example: true })
  showDateTime: boolean;

  @ApiProperty({ example: true })
  showDocumentNumber: boolean;

  @ApiProperty({ example: true })
  showHeaderDivider: boolean;

  @ApiProperty({ example: 'center' })
  headerAlign: string;

  @ApiProperty({ example: 'center' })
  footerAlign: string;

  @ApiProperty({ example: 'bottom' })
  qrPosition: string;

  @ApiProperty({ example: '2026-03-24T08:00:00.000Z' })
  updatedAt: string;
}
