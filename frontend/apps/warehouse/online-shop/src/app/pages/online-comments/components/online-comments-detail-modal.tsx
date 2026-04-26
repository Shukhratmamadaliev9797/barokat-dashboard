import { ModalLayout, Typography } from '@frontend-nx2/ui';
import type { OnlineCommentRow, ReviewStatus } from '../online-comments.types';
import {
  formatOnlineCommentDate,
  getOnlineCommentBookTitle,
  renderOnlineCommentRatingStars,
} from '../utils/online-comments-view.utils';
import {
  OnlineCommentsActionButton,
  OnlineCommentsInfoCard,
} from './online-comments-detail-parts';

export function OnlineCommentsDetailModal({
  row,
  actionLoading,
  onClose,
  onUpdateStatus,
  onArchive,
}: {
  row: OnlineCommentRow | null;
  actionLoading: boolean;
  onClose: () => void;
  onUpdateStatus: (status: ReviewStatus) => Promise<void>;
  onArchive: () => Promise<void>;
}) {
  if (!row) return null;
  const bookTitle = getOnlineCommentBookTitle({
    bookTitle: row.bookTitle,
    bookId: row.bookId,
    bookVariantId: row.bookVariantId,
  });

  return (
    <ModalLayout
      isOpen={Boolean(row)}
      onClose={onClose}
      title="Sharh tafsiloti"
      widthClassName="max-w-xl"
    >
      <div className="space-y-3">
        <OnlineCommentsInfoCard label="Kitob">
          <Typography variant="p" tone="title">
            {bookTitle}
          </Typography>
        </OnlineCommentsInfoCard>

        <OnlineCommentsInfoCard label="Foydalanuvchi">
          <Typography variant="p" tone="title">
            {row.authorName}
          </Typography>
        </OnlineCommentsInfoCard>

        <div className="grid gap-3 sm:grid-cols-2">
          <OnlineCommentsInfoCard label="Reyting">
            {renderOnlineCommentRatingStars(row.rating, 15)}
          </OnlineCommentsInfoCard>
          <OnlineCommentsInfoCard label="Sana">
            <Typography variant="p" tone="title">
              {formatOnlineCommentDate(row.createdAt)}
            </Typography>
          </OnlineCommentsInfoCard>
        </div>

        <OnlineCommentsInfoCard label="Sharh matni">
          <Typography variant="p" tone="title">
            {row.comment || '-'}
          </Typography>
        </OnlineCommentsInfoCard>

        <div className="flex flex-wrap justify-end gap-2 pt-1">
          {row.status === 'pending' ? (
            <>
              <OnlineCommentsActionButton
                label={actionLoading ? '...' : 'Tasdiqlash'}
                active={false}
                color="var(--color-success, #22c55e)"
                disabled={actionLoading}
                onClick={() => onUpdateStatus('approved')}
                icon={<path d="m8.5 12.5 2.5 2.5 4.5-5" />}
              />
              <OnlineCommentsActionButton
                label={actionLoading ? '...' : 'Rad etish'}
                active={false}
                color="var(--color-danger, #ef4444)"
                disabled={actionLoading}
                onClick={() => onUpdateStatus('rejected')}
                icon={
                  <>
                    <path d="m15 9-6 6" />
                    <path d="m9 9 6 6" />
                  </>
                }
              />
            </>
          ) : null}

          {row.status === 'rejected' ? (
              <OnlineCommentsActionButton
                label={actionLoading ? '...' : 'Arxivlash'}
                active={false}
                color="var(--color-danger, #ef4444)"
              disabled={actionLoading}
              onClick={onArchive}
              icon={
                <>
                  <path d="M3 7h18" />
                  <path d="M8 7V4h8v3" />
                  <path d="M6 10v9h12v-9" />
                </>
              }
            />
          ) : null}
        </div>
      </div>
    </ModalLayout>
  );
}
