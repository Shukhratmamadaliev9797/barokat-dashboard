import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString, MaxLength } from 'class-validator';

export class OnlineAktSverkaClientsQueryDto {
  @ApiPropertyOptional({ description: 'Search by customer name / phone / email' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  search?: string;
}

export class OnlineAktSverkaTransactionsQueryDto {
  @ApiPropertyOptional({ example: '2026-04-01' })
  @IsOptional()
  @IsDateString()
  dateFrom?: string;

  @ApiPropertyOptional({ example: '2026-04-30' })
  @IsOptional()
  @IsDateString()
  dateTo?: string;
}

