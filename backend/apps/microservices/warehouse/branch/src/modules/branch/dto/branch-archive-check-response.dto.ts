import { ApiProperty } from '@nestjs/swagger';

export class BranchArchiveDebtRowDto {
  @ApiProperty({ example: 'UZS' })
  currency: string;

  @ApiProperty({ example: 1250000 })
  balance: number;
}

export class BranchArchiveCheckResponseDto {
  @ApiProperty({ example: true })
  canArchive: boolean;

  @ApiProperty({ example: false })
  hasBlockingDocuments: boolean;

  @ApiProperty({ example: false })
  requiresForce: boolean;

  @ApiProperty({ example: 0 })
  openReplenishmentCount: number;

  @ApiProperty({ example: 0 })
  openTransferCount: number;

  @ApiProperty({ example: 3 })
  activeWorkerCount: number;

  @ApiProperty({ example: 42 })
  totalOnHandQuantity: number;

  @ApiProperty({ example: 5 })
  totalReservedQuantity: number;

  @ApiProperty({ type: () => BranchArchiveDebtRowDto, isArray: true })
  debtRows: BranchArchiveDebtRowDto[];
}
