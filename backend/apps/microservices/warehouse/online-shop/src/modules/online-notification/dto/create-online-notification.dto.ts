import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsIn,
  IsInt,
  IsObject,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';
import { ONLINE_NOTIFICATION_CATEGORIES } from '../entities/online-notification.entity';

export class CreateOnlineNotificationDto {
  @ApiPropertyOptional({ example: 1, nullable: true })
  @IsOptional()
  @IsInt()
  @IsPositive()
  clientId?: number;

  @ApiPropertyOptional({ example: 10, nullable: true })
  @IsOptional()
  @IsInt()
  @IsPositive()
  orderId?: number;

  @ApiPropertyOptional({
    enum: ONLINE_NOTIFICATION_CATEGORIES,
    example: 'system',
    default: 'system',
  })
  @IsOptional()
  @IsIn(ONLINE_NOTIFICATION_CATEGORIES)
  category?: (typeof ONLINE_NOTIFICATION_CATEGORIES)[number];

  @ApiProperty({ example: 'Yangi xabar' })
  @IsString()
  @MaxLength(255)
  title: string;

  @ApiPropertyOptional({ example: 'Buyurtmangiz tekshirildi.' })
  @IsOptional()
  @IsString()
  message?: string;

  @ApiPropertyOptional({
    example: { orderNumber: 'ON-2026-0001' },
    nullable: true,
  })
  @IsOptional()
  @IsObject()
  meta?: Record<string, unknown>;
}
