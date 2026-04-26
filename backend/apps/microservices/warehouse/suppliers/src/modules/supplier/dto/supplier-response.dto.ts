import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SupplierBalancesDto {
  @ApiProperty({ example: 1250000 })
  uzs: number;

  @ApiProperty({ example: 250.5 })
  usd: number;

  @ApiProperty({ example: 300000 })
  card: number;
}

export class SupplierResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Hilol Trade' })
  name: string;

  @ApiPropertyOptional({ example: '+998901234567' })
  telephone?: string | null;

  @ApiPropertyOptional({ example: '+998971112233', nullable: true })
  telephone2?: string | null;

  @ApiPropertyOptional({ example: 'Toshkent sh., Chilonzor tumani' })
  address?: string | null;

  @ApiPropertyOptional({ example: '2026-12-31' })
  term?: string | null;

  @ApiProperty({ type: SupplierBalancesDto })
  balances: SupplierBalancesDto;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-21T12:00:00.000Z' })
  updatedAt: Date;
}
