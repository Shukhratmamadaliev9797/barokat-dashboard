import { ApiProperty } from '@nestjs/swagger';

export class NetProfitRowResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  saleDate: string;

  @ApiProperty({ nullable: true })
  productName: string | null;

  @ApiProperty({ nullable: true })
  customerName: string | null;

  @ApiProperty()
  saleDocumentId: number;

  @ApiProperty()
  quantity: string;

  @ApiProperty()
  supplierUnitPrice: string;

  @ApiProperty()
  saleUnitPrice: string;

  @ApiProperty()
  profitAmount: string;
}
