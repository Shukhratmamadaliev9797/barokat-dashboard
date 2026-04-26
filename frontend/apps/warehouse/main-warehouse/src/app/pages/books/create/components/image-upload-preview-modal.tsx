import type { TranslateFn } from './image-upload-types';

type Props = {
  t: TranslateFn;
  previewImageUrl: string;
  onClose: () => void;
};

export function ImageUploadPreviewModal({ t, previewImageUrl, onClose }: Props) {
  if (!previewImageUrl) return null;
  const borderStyle = { borderColor: 'var(--color-slate-border)' } as const;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--color-black-medium)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-xl border p-2"
        style={{ ...borderStyle, backgroundColor: 'var(--color-panel-strong)' }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label={t('common.close')}
          className="absolute right-3 top-3 rounded-md border p-1.5"
          style={borderStyle}
          onClick={onClose}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" />
            <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" />
          </svg>
        </button>
        <img
          src={previewImageUrl}
          alt={t('app.inventoryAdd.viewImage')}
          className="max-h-[80vh] w-full rounded-lg object-contain"
        />
      </div>
    </div>
  );
}
