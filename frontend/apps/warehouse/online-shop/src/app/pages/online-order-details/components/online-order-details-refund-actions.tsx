import type { CSSProperties } from 'react';
import { IconOutlineButton } from '@frontend-nx2/ui';
import type { RefundStatus } from '../types/online-order-details.types';

type OnlineOrderDetailsRefundActionsProps = {
  panelStyle: CSSProperties;
  isLoading: boolean;
  actions: Array<{ status: RefundStatus; label: string; tone?: 'danger' }>;
  onAction: (status: RefundStatus) => void;
};

function ActionIcon({ danger = false }: { danger?: boolean }) {
  if (danger) {
    return (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 7 9 18l-5-5" />
    </svg>
  );
}

export function OnlineOrderDetailsRefundActions({
  panelStyle,
  isLoading,
  actions,
  onAction,
}: OnlineOrderDetailsRefundActionsProps) {
  const borderColor =
    typeof panelStyle.borderColor === 'string'
      ? panelStyle.borderColor
      : 'var(--color-slate-border)';

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {actions.map((action) => (
        <IconOutlineButton
          key={action.status}
          type="button"
          label={action.label}
          size="sm"
          icon={<ActionIcon danger={action.tone === 'danger'} />}
          iconColor={action.tone === 'danger' ? 'var(--color-red)' : 'var(--color-green)'}
          borderColor={borderColor}
          disabled={isLoading}
          onClick={() => onAction(action.status)}
        />
      ))}
    </div>
  );
}
