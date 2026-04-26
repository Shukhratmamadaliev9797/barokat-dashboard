import {
  InfoListTable,
  type InfoListTableColumn,
  Typography,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { OnlineCommentRow } from '../online-comments.types';
import { OnlineCommentsTableActions } from './online-comments-table-actions';
import {
  formatOnlineCommentDate,
  renderOnlineCommentRatingStars,
} from '../utils/online-comments-view.utils';

export function OnlineCommentsTable({
  rows,
  onRowClick,
  onApprove,
  onReject,
  onArchive,
}: {
  rows: OnlineCommentRow[];
  onRowClick: (row: OnlineCommentRow) => void;
  onApprove: (row: OnlineCommentRow) => void;
  onReject: (row: OnlineCommentRow) => void;
  onArchive: (row: OnlineCommentRow) => void;
}) {
  const columns = useMemo<InfoListTableColumn<OnlineCommentRow>[]>(
    () => [
      {
        key: 'author',
        header: 'Foydalanuvchi',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.authorName}
          </Typography>
        ),
      },
      {
        key: 'comment',
        header: 'Sharh',
        renderCell: (row) => (
          <span
            className="block overflow-hidden text-ellipsis whitespace-nowrap"
            title={row.comment || ''}
          >
            <Typography as="span" variant="label" tone="title">
              {row.comment}
            </Typography>
          </span>
        ),
      },
      {
        key: 'rating',
        header: 'Reyting',
        renderCell: (row) => renderOnlineCommentRatingStars(row.rating),
      },
      {
        key: 'createdAt',
        header: 'Sana',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {formatOnlineCommentDate(row.createdAt)}
          </Typography>
        ),
      },
      {
        key: 'actions',
        header: 'Amallar',
        renderCell: (row) => (
          <OnlineCommentsTableActions
            row={row}
            onApprove={onApprove}
            onReject={onReject}
            onArchive={onArchive}
          />
        ),
      },
    ],
    [onApprove, onReject, onArchive],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      emptyLabel="Sharhlar topilmadi."
      onRowClick={onRowClick}
      usePagination
      pageSize={12}
    />
  );
}
