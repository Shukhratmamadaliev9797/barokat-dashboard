import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayUnique,
  IsArray,
  IsDateString,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import {
  ONLINE_DISCOUNT_TYPES,
  type OnlineDiscountType,
} from '../entities/online-discount.entity';

export class CreateOnlineDiscountDto {
  @ApiProperty({
    type: [Number],
    example: [123, 124],
    description: 'Chegirma qo`llanadigan book variant IDlar',
  })
  @Type(() => Number)
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @Min(1, { each: true })
  bookVariantIds: number[];

  @ApiPropertyOptional({ example: 'Ramazon chegirmasi' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;

  @ApiProperty({ enum: ONLINE_DISCOUNT_TYPES, example: 'percent' })
  @IsIn(ONLINE_DISCOUNT_TYPES)
  discountType: OnlineDiscountType;

  @ApiProperty({
    example: 20,
    description: 'percent=20, fixed_amount=15000, fixed_price=79000',
  })
  @Type(() => Number)
  @IsNumber()
  @Min(0.01)
  discountValue: number;

  @ApiPropertyOptional({ example: '2026-04-12T00:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  startsAt?: string;

  @ApiPropertyOptional({ example: '2026-04-20T23:59:59.000Z' })
  @IsOptional()
  @IsDateString()
  endsAt?: string;
}
