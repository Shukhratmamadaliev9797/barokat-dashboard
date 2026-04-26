import { Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';

type Props = {
  open: boolean;
  title: string;
  message: string;
  isDeliverAction: boolean;
  panelStyle: CSSProperties;
  panelStrongStyle: CSSProperties;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function OnlineOrderDetailsConfirmModal({
  open,
  title,
  message,
  isDeliverAction,
  panelStyle,
  panelStrongStyle,
  loading,
  onClose,
  onConfirm,
}: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--color-black-medium)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border p-4 shadow-xl"
        style={{
          ...panelStrongStyle,
          borderColor: 'var(--color-slate-border)',
          color: 'var(--color-title)',
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="space-y-2">
          <Typography variant="label" tone="title">
            {title}
          </Typography>
          <Typography variant="caption" tone="muted">
            {message}
          </Typography>
        </div>
        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-lg border px-3 text-sm font-medium"
            style={panelStyle}
          >
            Bekor
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="h-9 rounded-lg border px-3 text-sm font-medium disabled:opacity-60"
            style={{
              ...panelStyle,
              borderColor: isDeliverAction ? '#14b8a6' : '#ef4444',
              color: isDeliverAction ? '#0f766e' : '#b91c1c',
            }}
          >
            {loading ? 'Saqlanmoqda...' : 'Tasdiqlash'}
          </button>
        </div>
      </div>
    </div>
  );
}
