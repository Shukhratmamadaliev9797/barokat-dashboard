import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEmail,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  IsIn,
  ValidateNested,
} from 'class-validator';
import {
  ONLINE_DELIVERY_TYPES,
  type OnlineDeliveryType,
} from '../entities/online-order.entity';
import { ONLINE_DISCOUNT_TYPES, type OnlineDiscountType } from '../../online-discount/entities/online-discount.entity';

export class CreateOnlineOrderLineDto {
  @ApiProperty({ example: 12 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  bookVariantId: number;

  @ApiPropertyOptional({ example: 'Atomik odatlar' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  titleSnapshot?: string;

  @ApiProperty({ example: 2 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  quantity: number;

  @ApiPropertyOptional({ example: 70000 })
  @Type(() => Number)
  @IsOptional()
  @IsPositive()
  originalUnitPrice?: number;

  @ApiProperty({ example: 55000 })
  @Type(() => Number)
  @IsPositive()
  finalUnitPrice: number;

  @ApiPropertyOptional({ example: 10 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  discountId?: number;

  @ApiPropertyOptional({ enum: ONLINE_DISCOUNT_TYPES, example: 'percent' })
  @IsOptional()
  @IsIn(ONLINE_DISCOUNT_TYPES)
  discountType?: OnlineDiscountType;

  @ApiPropertyOptional({ example: 20 })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  discountValue?: number;

  @ApiPropertyOptional({ example: 15000 })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  discountAmountPerUnit?: number;
}

export class CreateOnlineOrderDto {
  @ApiPropertyOptional({ example: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  clientId?: number;

  @ApiProperty({ example: 'Karimova Nodira' })
  @IsString()
  @MaxLength(255)
  customerName: string;

  @ApiPropertyOptional({ example: '+998941711438' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  phone?: string;

  @ApiPropertyOptional({ example: 'client@example.com' })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @ApiProperty({ example: 'Namangan viloyati' })
  @IsString()
  @MaxLength(150)
  region: string;

  @ApiProperty({ example: 'Uychi tumani' })
  @IsString()
  @MaxLength(150)
  district: string;

  @ApiProperty({ example: 'Birlashgan MFY, D109' })
  @IsString()
  @MaxLength(500)
  addressLine: string;

  @ApiPropertyOptional({ example: '12-xonadon' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  apartmentOrOffice?: string;

  @ApiPropertyOptional({ example: "3-yo'lak" })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  entrance?: string;

  @ApiPropertyOptional({ example: '5-qavat' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  floor?: string;

  @ApiPropertyOptional({ example: '45K' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  intercom?: string;

  @ApiPropertyOptional({ example: "Qo'ng'iroq qilib chiqilsin" })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  courierNote?: string;

  @ApiPropertyOptional({ enum: ONLINE_DELIVERY_TYPES, example: 'home' })
  @IsOptional()
  @IsIn(ONLINE_DELIVERY_TYPES)
  deliveryType?: OnlineDeliveryType;

  @ApiPropertyOptional({ example: 'Namangan, Chust, markaziy punkt' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  pickupPoint?: string;

  @ApiPropertyOptional({ example: 41.076024 })
  @Type(() => Number)
  @IsOptional()
  @IsNumber({}, { message: 'deliveryLat must be a valid number' })
  deliveryLat?: number;

  @ApiPropertyOptional({ example: 71.973724 })
  @Type(() => Number)
  @IsOptional()
  @IsNumber({}, { message: 'deliveryLng must be a valid number' })
  deliveryLng?: number;

  @ApiPropertyOptional({ example: 'Qo`ng`iroq qilib keling' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ example: 'cash' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  paymentProvider?: string;

  @ApiPropertyOptional({ example: 25000, default: 0 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  deliveryFee?: number;

  @ApiPropertyOptional({ example: 'WELCOME10' })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  couponCode?: string;

  @ApiProperty({ type: () => CreateOnlineOrderLineDto, isArray: true })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOnlineOrderLineDto)
  items: CreateOnlineOrderLineDto[];
}
