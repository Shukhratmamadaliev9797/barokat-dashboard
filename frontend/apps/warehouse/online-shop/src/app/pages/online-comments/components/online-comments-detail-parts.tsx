import type { ReactNode } from 'react';
import { Typography } from '@frontend-nx2/ui';

export function OnlineCommentsInfoCard({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      className="rounded-xl border p-3"
      style={{ borderColor: 'var(--color-slate-border)' }}
    >
      <Typography variant="label" tone="muted">
        {label}
      </Typography>
      <div className="mt-1">{children}</div>
    </div>
  );
}

export function OnlineCommentsActionButton({
  label,
  icon,
  color,
  active,
  disabled,
  onClick,
}: {
  label: string;
  icon: ReactNode;
  color: string;
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60"
      style={{
        borderColor: color,
        color,
        backgroundColor: active
          ? `color-mix(in srgb, ${color} 15%, transparent)`
          : 'transparent',
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        {icon}
      </svg>
      {label}
    </button>
  );
}
