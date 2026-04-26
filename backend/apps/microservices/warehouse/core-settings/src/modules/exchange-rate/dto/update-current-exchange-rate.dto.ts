import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, Min } from 'class-validator';

export class UpdateCurrentExchangeRateDto {
  @ApiProperty({
    example: 12650.25,
    description:
      'Current USD to UZS rate. Applied globally right after update.',
  })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0.0001)
  rate: number;
}
