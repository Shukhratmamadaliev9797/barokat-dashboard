import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { ONLINE_BOOK_COMMENT_STATUSES } from '../entities/online-book-comment.entity';

export class UpdateOnlineBookCommentStatusDto {
  @ApiProperty({ enum: ONLINE_BOOK_COMMENT_STATUSES, example: 'approved' })
  @IsIn(ONLINE_BOOK_COMMENT_STATUSES)
  status: (typeof ONLINE_BOOK_COMMENT_STATUSES)[number];

  @ApiPropertyOptional({
    example: 'Nomaqbul so`zlar borligi sababli rad etildi.',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  rejectionReason?: string;
}
