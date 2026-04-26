import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  ArrayUnique,
  IsArray,
  IsBoolean,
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

export class UpdateOnlineDiscountDto {
  @ApiPropertyOptional({ type: [Number], example: [123, 124] })
  @Type(() => Number)
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @Min(1, { each: true })
  bookVariantIds?: number[];

  @ApiPropertyOptional({ example: 'Yangi kampaniya nomi' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;

  @ApiPropertyOptional({ enum: ONLINE_DISCOUNT_TYPES, example: 'fixed_amount' })
  @IsOptional()
  @IsIn(ONLINE_DISCOUNT_TYPES)
  discountType?: OnlineDiscountType;

  @ApiPropertyOptional({ example: 15000 })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @Min(0.01)
  discountValue?: number;

  @ApiPropertyOptional({ example: '2026-04-12T00:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  startsAt?: string | null;

  @ApiPropertyOptional({ example: '2026-04-20T23:59:59.000Z' })
  @IsOptional()
  @IsDateString()
  endsAt?: string | null;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === true || value === 'true') return true;
    if (value === false || value === 'false') return false;
    return undefined;
  })
  isActive?: boolean;
}
