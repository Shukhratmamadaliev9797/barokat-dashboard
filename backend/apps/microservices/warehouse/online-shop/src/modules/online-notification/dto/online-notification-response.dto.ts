import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ONLINE_NOTIFICATION_CATEGORIES,
  type OnlineNotificationCategory,
} from '../entities/online-notification.entity';

export class OnlineNotificationResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiPropertyOptional({ example: 1, nullable: true })
  clientId?: number | null;

  @ApiPropertyOptional({ example: 10, nullable: true })
  orderId?: number | null;

  @ApiProperty({
    enum: ONLINE_NOTIFICATION_CATEGORIES,
    example: 'order_checked',
  })
  category: OnlineNotificationCategory;

  @ApiProperty({ example: 'Buyurtma tekshirildi' })
  title: string;

  @ApiPropertyOptional({
    example: "Buyurtmangiz tekshirildi va to'lovga tayyor.",
  })
  message?: string | null;

  @ApiProperty({ example: false })
  isRead: boolean;

  @ApiPropertyOptional({ nullable: true })
  readAt?: Date | null;

  @ApiPropertyOptional({
    nullable: true,
    example: { orderNumber: 'ON-2026-0001' },
  })
  meta?: Record<string, unknown> | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
