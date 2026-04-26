import { IconOutlineButton, ModalLayout, Typography } from '@frontend-nx2/ui';
import { useEffect, useMemo, useState } from 'react';
import type { AuthorRow } from '../types/authors.types';
import type { InventoryListRow } from '../../books/services/inventory-data.api';
import { authorBorderStyle } from '../constants/authors.constants';
import { normalizeApiBaseUrl } from '../../books/create/utils/inventory-add-book.shared';

type Props = {
  selectedAuthor: AuthorRow | null;
  linkedBooks: InventoryListRow[];
  onClose: () => void;
  onEdit?: (author: AuthorRow) => void;
  onDelete?: (author: AuthorRow) => void;
};

function InfoCell({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="rounded-lg border p-3" style={authorBorderStyle}>
      <Typography variant="caption" tone="muted">
        {title}
      </Typography>
      <Typography variant="label" tone="title">
        {value}
      </Typography>
    </div>
  );
}

export function AuthorsDetailsModal({
  selectedAuthor,
  linkedBooks,
  onClose,
  onEdit,
  onDelete,
}: Props) {
  const imageCandidates = useMemo(
    () => resolveAuthorImageCandidates(selectedAuthor?.imageUrl ?? ''),
    [selectedAuthor?.imageUrl],
  );
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    setImageIndex(0);
  }, [selectedAuthor?.imageUrl]);

  const imageSrc = imageCandidates[imageIndex] ?? '';

  return (
    <ModalLayout
      isOpen={selectedAuthor !== null}
      onClose={onClose}
      title={selectedAuthor ? selectedAuthor.name : 'Muallif tafsilotlari'}
      description="Muallif haqida asosiy ma'lumotlar"
      widthClassName="max-w-4xl"
    >
      {selectedAuthor ? (
        <div className="space-y-4">
          <div className="mx-auto aspect-square w-full max-w-72 overflow-hidden rounded-md border" style={authorBorderStyle}>
            {selectedAuthor.imageUrl ? (
              <img
                src={imageSrc}
                alt={selectedAuthor.name}
                className="h-full w-full object-cover"
                onError={() => {
                  setImageIndex((prev) =>
                    prev < imageCandidates.length - 1 ? prev + 1 : prev,
                  );
                }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Typography variant="caption" tone="muted">
                  Rasm yo&apos;q
                </Typography>
              </div>
            )}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <InfoCell title="Muallif" value={selectedAuthor.name} />
            <InfoCell title="Top muallif" value={selectedAuthor.isTop ? 'Ha' : "Yo'q"} />
            <InfoCell title="Kitoblar soni" value={linkedBooks.length} />
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 pt-3">
            <IconOutlineButton
              label="Tahrirlash"
              size="sm"
              iconColor="var(--color-cyan-accent)"
              icon={
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
              onClick={() => onEdit?.(selectedAuthor)}
            />
            <IconOutlineButton
              label="O'chirish"
              size="sm"
              iconColor="var(--color-danger)"
              icon={
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M3 7h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5 7h14v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
              onClick={() => onDelete?.(selectedAuthor)}
            />
          </div>
        </div>
      ) : null}
    </ModalLayout>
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
