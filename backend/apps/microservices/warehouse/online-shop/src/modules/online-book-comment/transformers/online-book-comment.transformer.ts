import type { OnlineBookCommentResponseDto } from '../dto/online-book-comment-response.dto';
import type { OnlineBookComment } from '../entities/online-book-comment.entity';

type OnlineBookCommentWithAuthor = OnlineBookComment & {
  authorName?: string | null;
  bookTitle?: string | null;
};

export function toOnlineBookCommentResponse(
  item: OnlineBookCommentWithAuthor,
): OnlineBookCommentResponseDto {
  return {
    id: item.id,
    clientId: item.clientId ?? null,
    authorName: item.authorName ?? null,
    bookId: item.bookId,
    bookVariantId: item.bookVariantId ?? null,
    bookTitle: item.bookTitle ?? null,
    rating: item.rating ?? null,
    comment: item.comment,
    status: item.status,
    moderatedByUserId: item.moderatedByUserId ?? null,
    moderatedAt: item.moderatedAt ?? null,
    rejectionReason: item.rejectionReason ?? null,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}
