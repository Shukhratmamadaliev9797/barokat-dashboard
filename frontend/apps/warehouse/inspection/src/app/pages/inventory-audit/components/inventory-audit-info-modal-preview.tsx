import { Button, Typography } from '@frontend-nx2/ui';
import { STATUS_CONFIG } from '../constants/inventory-audit.constants';
import type { InfoModalPreviewProps } from '../types/inventory-audit.types';
import { InventoryAuditStatusIcon } from './inventory-audit-status-icon';

export function InventoryAuditInfoModalPreview({
  label,
  status,
  title,
  description,
  message,
  buttonLabel,
  children,
}: InfoModalPreviewProps) {
  const palette = STATUS_CONFIG[status];

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="muted">
        {label}
      </Typography>
      <div
        className="mx-auto w-full max-w-md border p-6"
        style={{
          borderRadius: 'var(--radius, 12px)',
          borderColor: 'var(--color-slate-border)',
          backgroundColor: 'var(--color-panel-strong)',
        }}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: palette.iconBg,
              color: palette.iconColor,
              borderColor: palette.borderColor,
            }}
          >
            <InventoryAuditStatusIcon status={status} />
          </div>
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md"
            style={{ color: 'var(--color-muted)' }}
            aria-label="close-preview-modal"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="space-y-1">
          <Typography variant="h4" tone="white">
            {title}
          </Typography>
          <Typography variant="caption" tone="muted">
            {description}
          </Typography>
        </div>
        {message ? (
          <Typography variant="p" tone="title">
            {message}
          </Typography>
        ) : null}
        {children ? <div className="mt-3">{children}</div> : null}
        <div className="mt-5">
          <Button
            label={buttonLabel}
            tone={palette.buttonTone}
            size="sm"
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
