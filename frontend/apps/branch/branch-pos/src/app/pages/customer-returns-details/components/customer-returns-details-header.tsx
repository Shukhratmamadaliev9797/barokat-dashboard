import type { CSSProperties } from 'react';

type Props = {
  panelStyle: CSSProperties;
  onBack: () => void;
};

export function CustomerReturnsDetailsHeader({ panelStyle, onBack }: Props) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-2xl font-semibold" style={{ color: 'var(--color-title)' }}>
        Haridordan tovar qaytarish detali
      </h2>
      <button
        type="button"
        onClick={onBack}
        className="rounded-xl border px-4 py-2 text-sm font-medium transition-colors hover:opacity-80"
        style={panelStyle}
      >
        Ortga
      </button>
    </div>
  );
}
