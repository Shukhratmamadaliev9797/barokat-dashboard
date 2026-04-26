import type { CSSProperties } from 'react';
import { IconOutlineButton } from '@frontend-nx2/ui';

type OnlineOrderDetailsStatusActionsProps = {
  panelStyle: CSSProperties;
  isLoading: boolean;
  onDeliver: () => void;
  onCancel: () => void;
};

function ActionIcon({ cancel = false }: { cancel?: boolean }) {
  if (cancel) {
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
      <path d="M3 7h11v8H3z" />
      <path d="M14 10h4l3 3v2h-7z" />
      <circle cx="7" cy="18" r="1.5" />
      <circle cx="18" cy="18" r="1.5" />
    </svg>
  );
}

export function OnlineOrderDetailsStatusActions({
  panelStyle,
  isLoading,
  onDeliver,
  onCancel,
}: OnlineOrderDetailsStatusActionsProps) {
  const borderColor =
    typeof panelStyle.borderColor === 'string'
      ? panelStyle.borderColor
      : 'var(--color-slate-border)';

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <IconOutlineButton
        type="button"
        label="Yetkazib berildi"
        size="sm"
        icon={<ActionIcon />}
        iconColor="var(--color-green)"
        borderColor={borderColor}
        disabled={isLoading}
        onClick={onDeliver}
      />
      <IconOutlineButton
        type="button"
        label="Buyurtmani bekor qilish"
        size="sm"
        icon={<ActionIcon cancel />}
        iconColor="var(--color-red)"
        borderColor={borderColor}
        disabled={isLoading}
        onClick={onCancel}
      />
    </div>
  );
}
