import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsPositive, Max } from 'class-validator';
import { ONLINE_CONTACT_MESSAGE_STATUSES } from '../entities/online-contact-message.entity';

export class ListOnlineContactMessageDto {
  @ApiPropertyOptional({ example: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  clientId?: number;

  @ApiPropertyOptional({
    enum: ONLINE_CONTACT_MESSAGE_STATUSES,
    example: 'new',
  })
  @IsOptional()
  @IsIn(ONLINE_CONTACT_MESSAGE_STATUSES)
  status?: (typeof ONLINE_CONTACT_MESSAGE_STATUSES)[number];

  @ApiPropertyOptional({ example: 20, default: 20 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  @Max(100)
  take?: number;

  @ApiPropertyOptional({ example: 0, default: 0 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  skip?: number;
}
