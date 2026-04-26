import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsISO8601,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

export class CreateExchangeRateDto {
  @ApiProperty({
    example: 'USD',
    description: 'Base currency code (ISO-4217 style).',
  })
  @IsString()
  @Length(3, 3)
  baseCurrency: string;

  @ApiProperty({
    example: 'UZS',
    description: 'Quote currency code (ISO-4217 style).',
  })
  @IsString()
  @Length(3, 3)
  quoteCurrency: string;

  @ApiProperty({
    example: 12650.25,
    description: 'Exchange rate: 1 base = rate quote.',
  })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  rate: number;

  @ApiPropertyOptional({
    example: '2026-03-03T08:00:00.000Z',
    description: 'Rate effective timestamp. If omitted, current time is used.',
  })
  @IsOptional()
  @IsISO8601()
  effectiveAt?: string;

  @ApiPropertyOptional({
    example: 'manual',
    description: 'Source of exchange rate value.',
  })
  @IsOptional()
  @IsString()
  @MaxLength(60)
  source?: string;

  @ApiPropertyOptional({
    example: 'Morning update',
    description: 'Optional note.',
  })
  @IsOptional()
  @IsString()
  note?: string;
}
