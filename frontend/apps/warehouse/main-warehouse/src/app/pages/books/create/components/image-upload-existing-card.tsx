import type { ExistingImageCardProps } from './image-upload-types';

export function ImageUploadExistingCard({
  t,
  url,
  onPreview,
  onRemove,
  resolveImageCandidates,
}: ExistingImageCardProps) {
  const borderStyle = { borderColor: 'var(--color-slate-border)' } as const;
  const overlayStyle = {
    backgroundColor: 'var(--color-black-medium)',
    color: 'var(--color-white)',
  } as const;
  const candidates = (resolveImageCandidates?.(url) ?? [url]).filter(Boolean);
  if (candidates.length === 0) return null;

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const target = event.currentTarget;
    const fallbacks = JSON.parse(target.dataset.fallbacks || '[]') as string[];
    const next = fallbacks.shift();
    if (!next) return;
    target.dataset.fallbacks = JSON.stringify(fallbacks);
    target.src = next;
  };

  return (
    <div className="group relative aspect-[1/1.7] w-28 overflow-hidden rounded-lg border" style={borderStyle}>
      <img
        src={candidates[0]}
        data-fallbacks={JSON.stringify(candidates.slice(1))}
        onError={handleImageError}
        alt={t('app.inventoryAdd.images')}
        className="h-full w-full object-contain"
      />
      <div
        className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 transition-opacity group-hover:opacity-100"
        style={overlayStyle}
      >
        <button
          type="button"
          aria-label={t('app.inventoryAdd.viewImage')}
          className="rounded-md border p-1.5"
          style={borderStyle}
          onClick={() => onPreview(candidates[0])}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" strokeWidth="2" />
            <circle cx="12" cy="12" r="3" strokeWidth="2" />
          </svg>
        </button>
        {onRemove ? (
          <button
            type="button"
            aria-label={t('app.inventoryAdd.removeImage')}
            className="rounded-md border p-1.5"
            style={borderStyle}
            onClick={() => onRemove(url)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="3 6 5 6 21 6" strokeWidth="2" />
              <path d="M8 6V4h8v2" strokeWidth="2" />
              <path d="M19 6l-1 14H6L5 6" strokeWidth="2" />
              <line x1="10" y1="11" x2="10" y2="17" strokeWidth="2" />
              <line x1="14" y1="11" x2="14" y2="17" strokeWidth="2" />
            </svg>
          </button>
        ) : null}
      </div>
    </div>
  );
}
