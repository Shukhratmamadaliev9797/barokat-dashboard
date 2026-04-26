import { ApiProperty } from '@nestjs/swagger';

export class SalesWindowSellerResponseDto {
  @ApiProperty({ example: 18 })
  id: number;

  @ApiProperty({ example: 'cashier01' })
  username: string;

  @ApiProperty({ example: 'Kassir #1' })
  displayName: string;
}
