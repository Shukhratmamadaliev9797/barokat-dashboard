import { Typography } from '@frontend-nx2/ui';
import type { SelectedImageCardProps } from './image-upload-types';

export function ImageUploadSelectedCard({
  t,
  image,
  onPreview,
  onRemove,
}: SelectedImageCardProps) {
  const borderStyle = { borderColor: 'var(--color-slate-border)' } as const;
  const overlayStyle = {
    backgroundColor: 'var(--color-black-medium)',
    color: 'var(--color-white)',
  } as const;

  if (image.status === 'uploading') {
    return (
      <div className="aspect-[1/1.7] w-28 space-y-2 rounded-lg border p-2" style={borderStyle}>
        <Typography variant="caption" tone="title">
          {t('app.inventoryAdd.uploading')}
        </Typography>
        <div className="h-1.5 w-full rounded" style={{ backgroundColor: 'var(--color-blue-fade-20)' }}>
          <div
            className="h-1.5 rounded"
            style={{ width: `${image.progress}%`, backgroundColor: 'var(--color-blue-primary)' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="group relative aspect-[1/1.7] w-28 overflow-hidden rounded-lg border" style={borderStyle}>
      <img src={image.previewUrl} alt={image.file.name} className="h-full w-full object-contain" />
      <div
        className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 transition-opacity group-hover:opacity-100"
        style={overlayStyle}
      >
        <button
          type="button"
          aria-label={t('app.inventoryAdd.viewImage')}
          className="rounded-md border p-1.5"
          style={borderStyle}
          onClick={() => onPreview(image.previewUrl)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" strokeWidth="2" />
            <circle cx="12" cy="12" r="3" strokeWidth="2" />
          </svg>
        </button>
        <button
          type="button"
          aria-label={t('app.inventoryAdd.removeImage')}
          className="rounded-md border p-1.5"
          style={borderStyle}
          onClick={() => onRemove(image.id)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="3 6 5 6 21 6" strokeWidth="2" />
            <path d="M8 6V4h8v2" strokeWidth="2" />
            <path d="M19 6l-1 14H6L5 6" strokeWidth="2" />
            <line x1="10" y1="11" x2="10" y2="17" strokeWidth="2" />
            <line x1="14" y1="11" x2="14" y2="17" strokeWidth="2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
