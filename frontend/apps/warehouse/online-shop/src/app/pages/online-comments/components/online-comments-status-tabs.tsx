import {
  onlineOrdersPanelStyle,
} from '../../online-orders/styles/online-orders.styles';
import type { ReactNode } from 'react';
import type { ReviewStatus } from '../online-comments.types';

type Props = {
  activeTab: ReviewStatus;
  onChange: (next: ReviewStatus) => void;
};

function StatusTab({
  active,
  label,
  strokeColor,
  activeColor,
  withRightBorder = false,
  icon,
  onClick,
}: {
  active: boolean;
  label: string;
  strokeColor: string;
  activeColor: string;
  withRightBorder?: boolean;
  icon: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold transition ${
        active ? 'opacity-100' : 'opacity-70 hover:opacity-100'
      }`}
      style={{
        backgroundColor: active
          ? `color-mix(in srgb, ${activeColor} 18%, var(--color-panel))`
          : onlineOrdersPanelStyle.backgroundColor,
        borderRight: withRightBorder
          ? '1px solid var(--color-slate-border)'
          : undefined,
        color: 'var(--color-title)',
        boxShadow: active ? `inset 0 -2px 0 ${activeColor}` : 'none',
      }}
      onClick={onClick}
    >
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {icon}
      </svg>
      {label}
    </button>
  );
}

export function OnlineCommentsStatusTabs({ activeTab, onChange }: Props) {
  return (
    <div
      className="inline-flex overflow-hidden rounded-xl border"
      style={{
        ...onlineOrdersPanelStyle,
        borderColor: 'var(--color-slate-border)',
      }}
    >
      <StatusTab
        active={activeTab === 'pending'}
        label="Kutilmoqda"
        strokeColor="var(--color-warning, #f59e0b)"
        activeColor="var(--color-warning, #f59e0b)"
        withRightBorder
        onClick={() => onChange('pending')}
        icon={
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </>
        }
      />
      <StatusTab
        active={activeTab === 'approved'}
        label="Tasdiqlangan"
        strokeColor="var(--color-success, #22c55e)"
        activeColor="var(--color-success, #22c55e)"
        withRightBorder
        onClick={() => onChange('approved')}
        icon={
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="m8.5 12.5 2.5 2.5 4.5-5" />
          </>
        }
      />
      <StatusTab
        active={activeTab === 'rejected'}
        label="Rad etilgan"
        strokeColor="var(--color-danger, #ef4444)"
        activeColor="var(--color-danger, #ef4444)"
        onClick={() => onChange('rejected')}
        icon={
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="m15 9-6 6" />
            <path d="m9 9 6 6" />
          </>
        }
      />
    </div>
  );
}
