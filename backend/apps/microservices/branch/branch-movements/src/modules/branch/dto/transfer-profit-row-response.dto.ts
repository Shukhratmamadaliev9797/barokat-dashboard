import { ApiProperty } from '@nestjs/swagger';

export class TransferProfitRowResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  transferDate: string;

  @ApiProperty()
  requestId: number;

  @ApiProperty({ nullable: true })
  requestNumber: string | null;

  @ApiProperty()
  branchId: number;

  @ApiProperty({ nullable: true })
  branchName: string | null;

  @ApiProperty()
  bookVariantId: number;

  @ApiProperty({ nullable: true })
  productName: string | null;

  @ApiProperty()
  quantity: string;

  @ApiProperty()
  warehouseUnitCost: string;

  @ApiProperty()
  branchUnitSalePrice: string;

  @ApiProperty()
  totalCost: string;

  @ApiProperty()
  totalSale: string;

  @ApiProperty()
  transferProfit: string;

  @ApiProperty()
  status: string;
}

