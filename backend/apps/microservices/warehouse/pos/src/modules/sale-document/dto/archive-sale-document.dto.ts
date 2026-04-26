import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class ArchiveSaleDocumentDto {
  @ApiPropertyOptional({
    example: 'Cashier paused sale while customer checks another shelf',
    description: 'Archive comment (optional)',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  note?: string;
}

export class UnarchiveSaleDocumentDto {
  @ApiPropertyOptional({
    example: true,
    default: true,
    description: 'Refresh line prices from latest stock lot snapshots before reopening',
  })
  @IsOptional()
  @IsBoolean()
  refreshPrices?: boolean;
}

export class ReturnArchivedSaleDocumentDto {
  @ApiPropertyOptional({
    example: 'Customer changed mind, release reserved stock',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  note?: string;
}
