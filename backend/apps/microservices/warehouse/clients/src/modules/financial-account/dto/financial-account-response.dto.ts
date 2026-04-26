import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { FINANCIAL_ACCOUNT_OWNER_TYPES } from '../entities/financial-account.entity';

export class FinancialAccountResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ enum: FINANCIAL_ACCOUNT_OWNER_TYPES, example: 'supplier' })
  ownerType: 'supplier' | 'customer';

  @ApiProperty({ example: 42 })
  ownerId: number;

  @ApiPropertyOptional({ example: 'Legacy supplier account' })
  notes?: string | null;

  @ApiProperty({ example: '2026-02-26T10:00:00.000Z' })
  createdAt: Date;
}
