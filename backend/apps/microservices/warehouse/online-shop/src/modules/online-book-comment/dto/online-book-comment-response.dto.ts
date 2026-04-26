import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ONLINE_BOOK_COMMENT_STATUSES,
  type OnlineBookCommentStatus,
} from '../entities/online-book-comment.entity';

export class OnlineBookCommentResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiPropertyOptional({ example: 1, nullable: true })
  clientId?: number | null;

  @ApiPropertyOptional({ example: 'Ali Valiyev', nullable: true })
  authorName?: string | null;

  @ApiProperty({ example: 19 })
  bookId: number;

  @ApiPropertyOptional({ example: 42, nullable: true })
  bookVariantId?: number | null;

  @ApiPropertyOptional({ example: 'Atomic Habits', nullable: true })
  bookTitle?: string | null;

  @ApiPropertyOptional({ example: 5, nullable: true })
  rating?: number | null;

  @ApiProperty({ example: 'Juda yaxshi kitob ekan.' })
  comment: string;

  @ApiProperty({ enum: ONLINE_BOOK_COMMENT_STATUSES, example: 'approved' })
  status: OnlineBookCommentStatus;

  @ApiPropertyOptional({ example: 'admin-1', nullable: true })
  moderatedByUserId?: string | null;

  @ApiPropertyOptional({ nullable: true })
  moderatedAt?: Date | null;

  @ApiPropertyOptional({ nullable: true })
  rejectionReason?: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
