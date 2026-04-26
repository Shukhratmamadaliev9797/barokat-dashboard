import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsPositive, Max } from 'class-validator';
import { ONLINE_BOOK_COMMENT_STATUSES } from '../entities/online-book-comment.entity';

export class ListOnlineBookCommentDto {
  @ApiPropertyOptional({ example: 19 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  bookId?: number;

  @ApiPropertyOptional({ example: 42 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  bookVariantId?: number;

  @ApiPropertyOptional({ example: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  clientId?: number;

  @ApiPropertyOptional({
    enum: ONLINE_BOOK_COMMENT_STATUSES,
    example: 'approved',
  })
  @IsOptional()
  @IsIn(ONLINE_BOOK_COMMENT_STATUSES)
  status?: (typeof ONLINE_BOOK_COMMENT_STATUSES)[number];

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
