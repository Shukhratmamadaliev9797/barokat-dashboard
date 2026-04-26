import { type ReactNode } from 'react';
import { Typography } from '@frontend-nx2/ui';

type OnlineShopPageHeaderProps = {
  title: string;
  description: string;
  icon: ReactNode;
  action?: ReactNode;
};

export function OnlineShopPageHeader({
  title,
  description,
  icon,
  action,
}: OnlineShopPageHeaderProps) {
  return (
    <div
      className="flex flex-wrap items-start justify-between gap-3 border-b pb-3"
      style={{ borderColor: 'var(--color-slate-border)' }}
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border"
            style={{
              borderColor: 'var(--color-slate-border)',
              backgroundColor: 'var(--color-panel)',
              color: 'var(--color-title)',
            }}
          >
            {icon}
          </span>
          <Typography variant="h2" tone="white">
            {title}
          </Typography>
        </div>
        <Typography variant="caption" tone="muted">
          {description}
        </Typography>
      </div>
      {action ?? null}
    </div>
  );
}

