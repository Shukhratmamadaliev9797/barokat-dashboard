import { ThreeDotsDropdown, Typography } from '@frontend-nx2/ui';
import type { ReactNode } from 'react';
import type { OnlineCommentRow } from '../online-comments.types';

type Props = {
  row: OnlineCommentRow;
  onApprove: (row: OnlineCommentRow) => void;
  onReject: (row: OnlineCommentRow) => void;
  onArchive: (row: OnlineCommentRow) => void;
};

function TriggerWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-center" onClick={(event) => event.stopPropagation()}>
      {children}
    </div>
  );
}

export function OnlineCommentsTableActions({
  row,
  onApprove,
  onReject,
  onArchive,
}: Props) {
  if (row.status !== 'pending') {
    if (row.status === 'rejected') {
      return (
        <TriggerWrapper>
          <ThreeDotsDropdown
            triggerAriaLabel={`online-comment-actions-${row.id}`}
            triggerClassName="h-8 w-8 rounded-md"
            items={[
              {
                key: 'archive',
                label: 'Arxivlash',
                tone: 'danger',
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 7h18" />
                    <path d="M8 7V4h8v3" />
                    <path d="M6 10v9h12v-9" />
                  </svg>
                ),
                onClick: () => onArchive(row),
              },
            ]}
          />
        </TriggerWrapper>
      );
    }
    return (
      <Typography as="span" variant="label" tone="muted">
        -
      </Typography>
    );
  }

  return (
    <TriggerWrapper>
      <ThreeDotsDropdown
        triggerAriaLabel={`online-comment-actions-${row.id}`}
        triggerClassName="h-8 w-8 rounded-md"
        items={[
          {
            key: 'approve',
            label: 'Tasdiqlash',
            icon: (
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 7 9 18l-5-5" />
              </svg>
            ),
            onClick: () => onApprove(row),
          },
          {
            key: 'reject',
            label: 'Rad etish',
            tone: 'danger',
            icon: (
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 9-6 6" />
                <path d="m9 9 6 6" />
              </svg>
            ),
            onClick: () => onReject(row),
          },
        ]}
      />
    </TriggerWrapper>
  );
}
