import { ApiProperty } from '@nestjs/swagger';
import { IsIn } from 'class-validator';
import { ONLINE_CONTACT_MESSAGE_STATUSES } from '../entities/online-contact-message.entity';

export class UpdateOnlineContactMessageStatusDto {
  @ApiProperty({
    enum: ONLINE_CONTACT_MESSAGE_STATUSES,
    example: 'read',
  })
  @IsIn(ONLINE_CONTACT_MESSAGE_STATUSES)
  status: (typeof ONLINE_CONTACT_MESSAGE_STATUSES)[number];
}
