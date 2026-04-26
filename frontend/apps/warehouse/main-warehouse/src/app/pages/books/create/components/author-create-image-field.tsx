import { Typography } from '@frontend-nx2/ui';
import { useEffect, useMemo, useRef, useState } from 'react';
import { normalizeApiBaseUrl } from '../utils/inventory-add-book.shared';

type Props = {
  t: (key: string) => string;
  imageUrl: string;
  setImageUrl: (value: string) => void;
  setImageFile: (file: File | null) => void;
};

export function AuthorCreateImageField({
  t,
  imageUrl,
  setImageUrl,
  setImageFile,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const borderStyle = { borderColor: 'var(--color-slate-border)' } as const;
  const hoverOverlayStyle = {
    backgroundColor: 'var(--color-black-medium)',
    color: 'var(--color-white)',
  } as const;
  const previewCandidates = useMemo(
    () => resolveAuthorImageCandidates(imageUrl),
    [imageUrl],
  );
  const [previewIndex, setPreviewIndex] = useState(0);

  useEffect(() => {
    setPreviewIndex(0);
  }, [imageUrl]);

  const previewSrc = previewCandidates[previewIndex] ?? '';

  return (
    <div className="space-y-1">
      <Typography variant="caption" tone="muted">
        {t('app.inventoryAdd.imageLabel')}
      </Typography>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {imageUrl ? (
          <div
            className="group relative aspect-square w-40 overflow-hidden rounded-lg border"
            style={borderStyle}
          >
            <img
              src={previewSrc}
              alt="author-preview"
              className="h-full w-full object-cover"
              onError={() => {
                setPreviewIndex((prev) =>
                  prev < previewCandidates.length - 1 ? prev + 1 : prev,
                );
              }}
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="rounded bg-black/55 px-2 py-0.5 text-[11px] text-white">
                2:2
              </span>
            </div>
            <div
              className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100"
              style={hoverOverlayStyle}
            >
              <button
                type="button"
                className="rounded-md border p-1.5"
                style={borderStyle}
                onClick={() => {
                  if (imageUrl.startsWith('blob:')) URL.revokeObjectURL(imageUrl);
                  setImageUrl('');
                  setImageFile(null);
                }}
                aria-label={t('app.inventoryAdd.removeImage')}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M8 6V4h8v2" />
                  <path d="M19 6l-1 14H6L5 6" />
                  <line x1="10" y1="11" x2="10" y2="17" />
                  <line x1="14" y1="11" x2="14" y2="17" />
                </svg>
              </button>
            </div>
          </div>
        ) : null}

        {!imageUrl ? (
          <div
            className="relative flex aspect-square w-40 flex-col items-center justify-center rounded-lg border border-dashed p-3 text-center"
            style={borderStyle}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                if (imageUrl) URL.revokeObjectURL(imageUrl);
                setImageUrl(URL.createObjectURL(file));
                setImageFile(file);
                event.target.value = '';
              }}
            />
            <button
              type="button"
              className="flex flex-col items-center gap-1"
              onClick={() => fileInputRef.current?.click()}
              aria-label={t('app.inventoryAdd.upload')}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <Typography variant="caption" tone="title">
                {t('app.inventoryAdd.upload')}
              </Typography>
              <Typography variant="caption" tone="muted">
                2:2
              </Typography>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function resolveAuthorImageCandidates(rawUrl: string): string[] {
  const url = String(rawUrl ?? '').trim();
  if (!url) return [];
  if (/^(https?:)?\/\//i.test(url) || url.startsWith('blob:') || url.startsWith('data:')) {
    return [url];
  }

  const normalizedPath = url.startsWith('/') ? url : `/${url}`;
  const apiBase = normalizeApiBaseUrl();
  const roots = new Set<string>();

  const pushRoot = (value: string | undefined) => {
    const raw = String(value ?? '').trim();
    if (!raw) return;
    const normalized = raw.replace(/\/$/, '');
    const withoutApi = normalized.replace(/\/api$/, '');
    roots.add(withoutApi);
    if (/\/api$/i.test(normalized)) {
      roots.add(normalized);
    } else {
      roots.add(`${withoutApi}/api`);
    }
  };

  pushRoot(import.meta.env.VITE_MAIN_WAREHOUSE_API_URL as string | undefined);
  pushRoot(import.meta.env.VITE_GATEWAY_API_URL as string | undefined);
  pushRoot(import.meta.env.VITE_ROOT_API_URL as string | undefined);
  pushRoot(apiBase);

  if (typeof window !== 'undefined' && window.location?.origin) {
    pushRoot(window.location.origin);
  }

  const rootValues = Array.from(roots);
  for (const root of rootValues) {
    try {
      const parsed = new URL(root);
      if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
        if (
          parsed.port === '9000' ||
          parsed.port === '9002' ||
          parsed.port === '7000' ||
          parsed.port === '4200' ||
          parsed.port === '4208'
        ) {
          roots.add(`${parsed.protocol}//${parsed.hostname}:9000`);
          roots.add(`${parsed.protocol}//${parsed.hostname}:9000/api`);
          roots.add(`${parsed.protocol}//${parsed.hostname}:9002`);
          roots.add(`${parsed.protocol}//${parsed.hostname}:9002/api`);
          roots.add(`${parsed.protocol}//${parsed.hostname}:6004`);
        }
      }
    } catch {
      // ignore parse errors
    }
  }

  const result: string[] = [];
  for (const root of roots) {
    try {
      result.push(new URL(normalizedPath, `${root}/`).toString());
    } catch {
      // ignore malformed root
    }
  }

  if (result.length === 0) return [normalizedPath];

  const score = (value: string) => {
    if (value.includes(':9000/api/uploads/')) return 0;
    if (value.includes(':9002/uploads/')) return 1;
    if (value.includes(':9000/uploads/')) return 2;
    if (value.includes(':6004/uploads/')) return 3;
    if (value.includes('/api/uploads/')) return 4;
    if (value.includes('/uploads/')) return 5;
    return 10;
  };

  return Array.from(new Set(result)).sort((a, b) => score(a) - score(b));
}
