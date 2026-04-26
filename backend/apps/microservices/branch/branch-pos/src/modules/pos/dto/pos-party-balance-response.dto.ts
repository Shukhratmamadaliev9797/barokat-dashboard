import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CurrencyBalanceDto } from './financial-account-balance.dto';
import { POS_PARTY_BALANCE_TYPES, type PosPartyBalanceType } from './pos-party-balance-query.dto';

export class PosPartyBalanceResponseDto {
  @ApiProperty({ enum: POS_PARTY_BALANCE_TYPES, example: 'customer' })
  partyType: PosPartyBalanceType;

  @ApiProperty({ example: 7 })
  partyId: number;

  @ApiProperty({ example: 12 })
  financialAccountId: number;

  @ApiPropertyOptional({ example: 'Hilol Trade', nullable: true })
  partyName?: string | null;

  @ApiProperty({ type: () => CurrencyBalanceDto, isArray: true })
  rows: CurrencyBalanceDto[];
}
