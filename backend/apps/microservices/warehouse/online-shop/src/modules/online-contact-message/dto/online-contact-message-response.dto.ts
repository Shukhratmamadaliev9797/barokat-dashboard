import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ONLINE_CONTACT_MESSAGE_STATUSES,
  type OnlineContactMessageStatus,
} from '../entities/online-contact-message.entity';

export class OnlineContactMessageResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiPropertyOptional({ example: 1, nullable: true })
  clientId?: number | null;

  @ApiProperty({ example: 'Ali Valiyev' })
  customerName: string;

  @ApiPropertyOptional({ example: '+998901112233', nullable: true })
  telephone?: string | null;

  @ApiPropertyOptional({ example: 'user@example.com', nullable: true })
  email?: string | null;

  @ApiProperty({ example: "Buyurtma bo'yicha savolim bor edi." })
  message: string;

  @ApiProperty({ enum: ONLINE_CONTACT_MESSAGE_STATUSES, example: 'new' })
  status: OnlineContactMessageStatus;

  @ApiPropertyOptional({ example: 'admin-1', nullable: true })
  readByUserId?: string | null;

  @ApiPropertyOptional({ nullable: true })
  readAt?: Date | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
