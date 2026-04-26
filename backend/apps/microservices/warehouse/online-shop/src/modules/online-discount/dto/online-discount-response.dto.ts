import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ONLINE_DISCOUNT_TYPES } from '../entities/online-discount.entity';

export class OnlineDiscountResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ type: [Number], example: [123, 124] })
  bookVariantIds: number[];

  @ApiPropertyOptional({
    example: 123,
    description: 'Legacy maydon: birinchi variant ID',
    nullable: true,
  })
  bookVariantId?: number | null;

  @ApiPropertyOptional({ example: 'Ramazon chegirmasi', nullable: true })
  name?: string | null;

  @ApiProperty({ enum: ONLINE_DISCOUNT_TYPES, example: 'percent' })
  discountType: string;

  @ApiProperty({ example: 20 })
  discountValue: number;

  @ApiPropertyOptional({ example: '2026-04-12T00:00:00.000Z', nullable: true })
  startsAt?: string | null;

  @ApiPropertyOptional({ example: '2026-04-20T23:59:59.000Z', nullable: true })
  endsAt?: string | null;

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiProperty({ example: true })
  isActiveNow: boolean;

  @ApiProperty({ example: '2026-04-11T12:00:00.000Z' })
  createdAt: string;

  @ApiProperty({ example: '2026-04-11T12:00:00.000Z' })
  updatedAt: string;
}
