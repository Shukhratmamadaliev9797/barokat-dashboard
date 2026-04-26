import type { CSSProperties } from 'react';

type Props = {
  panelStrongStyle: CSSProperties;
  tone: 'loading' | 'error';
  message: string;
};

export function CustomerReturnsDetailsState({
  panelStrongStyle,
  tone,
  message,
}: Props) {
  return (
    <div className="rounded-2xl border p-4 text-sm" style={panelStrongStyle}>
      <span style={{ color: tone === 'error' ? 'var(--color-orange)' : 'var(--color-muted)' }}>
        {message}
      </span>
    </div>
  );
}
