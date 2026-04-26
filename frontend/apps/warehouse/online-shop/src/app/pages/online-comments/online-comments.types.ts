export type ReviewTab = 'pending' | 'approved' | 'rejected';

export type ReviewStatus = 'pending' | 'approved' | 'rejected';

export type OnlineCommentRow = {
  id: number;
  bookId: number;
  bookVariantId: number | null;
  bookTitle: string | null;
  authorName: string;
  rating: number | null;
  comment: string;
  status: ReviewStatus;
  rejectionReason: string | null;
  createdAt: string;
};
