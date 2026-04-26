import { ApiProperty } from '@nestjs/swagger';

export class BranchBalanceRowDto {
  @ApiProperty({ enum: ['UZS', 'USD', 'CARD'], example: 'UZS' })
  currency: 'UZS' | 'USD' | 'CARD';

  @ApiProperty({ example: 2500000 })
  debit: number;

  @ApiProperty({ example: 400000 })
  credit: number;

  @ApiProperty({ example: 2100000 })
  balance: number;
}

export class BranchBalanceResponseDto {
  @ApiProperty({ example: 14 })
  accountId: number;

  @ApiProperty({ type: BranchBalanceRowDto, isArray: true })
  rows: BranchBalanceRowDto[];
}

