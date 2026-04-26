import { ApiProperty } from '@nestjs/swagger';

export class SalesWindowContextResponseDto {
  @ApiProperty({ example: 13000.25 })
  usdRate: number;

  @ApiProperty({ example: '2026-03-03T12:40:00.000Z' })
  effectiveAt: string;

  @ApiProperty({ enum: ['UZS', 'USD'], isArray: true, example: ['UZS', 'USD'] })
  currencies: Array<'UZS' | 'USD'>;

  @ApiProperty({ enum: ['retail', 'sale', 'wholesale'], isArray: true })
  priceTiers: Array<'retail' | 'sale' | 'wholesale'>;

  @ApiProperty({ enum: ['check', 'no-check'], isArray: true })
  receiptModes: Array<'check' | 'no-check'>;

  @ApiProperty({ enum: ['cash', 'terminal'], isArray: true })
  paymentChannels: Array<'cash' | 'terminal'>;
}
