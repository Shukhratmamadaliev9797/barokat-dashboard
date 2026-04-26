import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsPositive } from 'class-validator';

export const POS_PARTY_BALANCE_TYPES = ['supplier', 'customer', 'employee'] as const;
export type PosPartyBalanceType = (typeof POS_PARTY_BALANCE_TYPES)[number];

export class PosPartyBalanceQueryDto {
  @ApiProperty({ enum: POS_PARTY_BALANCE_TYPES, example: 'customer' })
  @IsIn(POS_PARTY_BALANCE_TYPES)
  partyType: PosPartyBalanceType;

  @ApiProperty({ example: 7 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  partyId: number;
}
