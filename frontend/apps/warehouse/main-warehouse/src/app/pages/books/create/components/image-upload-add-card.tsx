import { Typography } from '@frontend-nx2/ui';
import { useRef } from 'react';
import type { TranslateFn } from './image-upload-types';

type Props = {
  t: TranslateFn;
  onSelectFiles: (files: FileList | null) => void;
};

export function ImageUploadAddCard({ t, onSelectFiles }: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const borderStyle = { borderColor: 'var(--color-slate-border)' } as const;

  return (
    <div
      className="flex aspect-[1/1.7] w-28 flex-col items-center justify-center rounded-lg border border-dashed p-2 text-center"
      style={borderStyle}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(event) => {
          onSelectFiles(event.target.files);
          event.target.value = '';
        }}
      />
      <button
        type="button"
        className="flex h-full w-full flex-col items-center justify-center gap-1"
        onClick={() => fileInputRef.current?.click()}
        aria-label={t('app.inventoryAdd.upload')}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <line x1="12" y1="5" x2="12" y2="19" strokeWidth="2" />
          <line x1="5" y1="12" x2="19" y2="12" strokeWidth="2" />
        </svg>
        <Typography variant="caption" tone="title">
          {t('app.inventoryAdd.upload')}
        </Typography>
        <Typography variant="caption" tone="muted">
          1:2
        </Typography>
      </button>
    </div>
  );
}
