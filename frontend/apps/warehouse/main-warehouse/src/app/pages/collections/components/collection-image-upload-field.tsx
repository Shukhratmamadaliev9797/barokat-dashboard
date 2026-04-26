import { SectionContainer, Typography } from '@frontend-nx2/ui';
import { useRef } from 'react';

type CollectionImageUploadFieldProps = {
  imagePreviewUrl: string;
  onSelectImage: (file: File | null) => void;
  onRemoveImage: () => void;
};

export function CollectionImageUploadField({
  imagePreviewUrl,
  onSelectImage,
  onRemoveImage,
}: CollectionImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const borderStyle = { borderColor: 'var(--color-slate-border)' } as const;
  const overlayStyle = {
    backgroundColor: 'var(--color-black-medium)',
    color: 'var(--color-white)',
  } as const;

  return (
    <SectionContainer label="Kolleksiya rasmi">
      <div className="flex gap-3 overflow-x-auto pb-1">
        {imagePreviewUrl ? (
          <div
            className="group relative min-w-40 overflow-hidden rounded-lg border"
            style={borderStyle}
          >
            <img
              src={imagePreviewUrl}
              alt="collection-preview"
              className="h-28 w-full object-contain"
            />
            <div
              className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 transition-opacity group-hover:opacity-100"
              style={overlayStyle}
            >
              <button
                type="button"
                aria-label="collection-image-preview"
                className="rounded-md border p-1.5"
                style={borderStyle}
                onClick={() =>
                  window.open(imagePreviewUrl, '_blank', 'noopener,noreferrer')
                }
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="12" r="3" strokeWidth="2" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="collection-image-remove"
                className="rounded-md border p-1.5"
                style={borderStyle}
                onClick={onRemoveImage}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <polyline points="3 6 5 6 21 6" strokeWidth="2" />
                  <path d="M8 6V4h8v2" strokeWidth="2" />
                  <path d="M19 6l-1 14H6L5 6" strokeWidth="2" />
                  <line x1="10" y1="11" x2="10" y2="17" strokeWidth="2" />
                  <line x1="14" y1="11" x2="14" y2="17" strokeWidth="2" />
                </svg>
              </button>
            </div>
          </div>
        ) : (
          <div
            className="flex min-h-28 min-w-40 flex-col items-center justify-center rounded-lg border border-dashed p-3 text-center"
            style={borderStyle}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple={false}
              className="hidden"
              onChange={(event) => {
                onSelectImage(event.target.files?.[0] ?? null);
                event.target.value = '';
              }}
            />
            <button
              type="button"
              className="flex flex-col items-center gap-1"
              onClick={() => inputRef.current?.click()}
              aria-label="collection-image-upload"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <line x1="12" y1="5" x2="12" y2="19" strokeWidth="2" />
                <line x1="5" y1="12" x2="19" y2="12" strokeWidth="2" />
              </svg>
              <Typography variant="caption" tone="title">
                Rasm yuklash
              </Typography>
            </button>
          </div>
        )}
      </div>
    </SectionContainer>
  );
}
