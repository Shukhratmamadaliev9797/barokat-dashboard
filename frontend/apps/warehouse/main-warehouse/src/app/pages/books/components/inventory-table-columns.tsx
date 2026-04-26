/* eslint-disable smart-city/component-max-lines */
import { Checkbox, ThreeDotsDropdown, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { InventoryListRow } from '../services/inventory-data.api';
import { normalizeApiBaseUrl } from '../create/utils/inventory-add-book.shared';

type Args = {
  editLabel: string;
  addVariantLabel: string;
  hardDeleteLabel: string;
  aktSverkaLabel: string;
  onEdit: (id: number) => void;
  onAddVariant: (id: number) => void;
  onHardDelete: (id: number) => void;
  onOpenAktSverka: (id: number) => void;
  onToggleHideFromWebApp: (id: number, checked: boolean) => void;
  canEdit: boolean;
  canAddVariant: boolean;
  canHardDelete: boolean;
  canOpenAktSverka: boolean;
  canToggleHideFromWebApp: boolean;
  noEditReason: string;
  noAddVariantReason: string;
  noHardDeleteReason: string;
  noAktSverkaReason: string;
  noToggleHideReason: string;
};

export function buildInventoryTableColumns(args: Args): InfoListTableColumn<InventoryListRow>[] {
  const formatNumber = (value: number) =>
    Number(value ?? 0).toLocaleString('ru-RU');
  const mainWarehouseApiBase = normalizeApiBaseUrl();
  const mainWarehouseOrigin = mainWarehouseApiBase.replace(/\/api\/?$/, '');
  const imageCandidates = (url: string) => {
    if (!url) return [];
    if (url.startsWith('http://') || url.startsWith('https://')) return [url];
    const normalized = url.startsWith('/') ? url : `/${url}`;
    return [
      `${mainWarehouseApiBase}${normalized}`,
      `${mainWarehouseOrigin}${normalized}`,
      normalized,
    ];
  };
  const onPreviewImageError = (event: { currentTarget: HTMLImageElement }) => {
    const target = event.currentTarget as HTMLImageElement;
    const fallbacks = JSON.parse(target.dataset.fallbacks || '[]') as string[];
    const next = fallbacks.shift();
    if (!next) return;
    target.dataset.fallbacks = JSON.stringify(fallbacks);
    target.src = next;
  };

  return [
    {
      key: 'previewImageUrl',
      header: 'Rasmlar',
      width: '92px',
      align: 'center',
      renderCell: (row) => {
        const candidates = imageCandidates(row.previewImageUrl);
        return (
          <div className="flex items-center justify-center">
            {candidates.length > 0 ? (
              <img
                src={candidates[0]}
                data-fallbacks={JSON.stringify(candidates.slice(1))}
                onError={onPreviewImageError}
                alt={`${row.title} rasmi`}
                className="h-10 w-10 rounded-md border object-cover"
                style={{ borderColor: 'var(--color-slate-border)' }}
                loading="lazy"
              />
            ) : (
              <div
                className="flex h-10 w-10 items-center justify-center rounded-md border"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="9" cy="9" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
              </div>
            )}
          </div>
        );
      },
    },
    {
      key: 'code',
      header: 'Code',
      renderCell: (row) => <Typography as="span" variant="label" tone="title">{row.code || '-'}</Typography>,
    },
    {
      key: 'title',
      header: 'Kitob nomi',
      renderCell: (row) => <Typography as="span" variant="label" tone="title">{row.title}</Typography>,
    },
    {
      key: 'mainCategory',
      header: 'Asosiy kategoriya',
      renderCell: (row) => <Typography as="span" variant="label" tone="title">{row.mainCategory}</Typography>,
    },
    {
      key: 'hideFromWebApp',
      header: "Web/Ilovadan o'chirish",
      renderCell: (row) => (
        <div
          className="flex items-center gap-2"
          title={!args.canToggleHideFromWebApp ? args.noToggleHideReason : undefined}
        >
          <Checkbox
            aria-label={`hide-from-web-mobile-app-${row.id}`}
            checked={Boolean(row.hideFromWebApp)}
            disabled={!args.canToggleHideFromWebApp}
            onChange={(checked) => args.onToggleHideFromWebApp(row.id, checked)}
          />
          <Typography as="span" variant="label" tone={row.hideFromWebApp ? 'warning' : 'title'}>
            {row.hideFromWebApp ? "O'chirilgan" : "Ko'rinadi"}
          </Typography>
        </div>
      ),
    },
    {
      key: 'batchCount',
      header: 'Nechta partiya',
      renderCell: (row) => <Typography as="span" variant="label" tone="title">{row.batchCount}</Typography>,
    },
    {
      key: 'totalStock',
      header: 'Qoldiq',
      renderCell: (row) => <Typography as="span" variant="label" tone="title">{formatNumber(row.totalStock)}</Typography>,
    },
    {
      key: 'barcode',
      header: 'Shtrix kod',
      renderCell: (row) => <Typography as="span" variant="label" tone="title">{row.barcode}</Typography>,
    },
    {
      key: 'actions',
      header: 'Amallar',
      renderCell: (row) => (
        <ThreeDotsDropdown
          triggerAriaLabel="row-actions"
          triggerClassName="h-8 w-8 rounded-md"
          items={
            [
              args.canEdit
                ? {
                    key: 'edit',
                    label: args.editLabel,
                    icon: <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
                    onClick: () => args.onEdit(row.id),
                  }
                : null,
              !args.canEdit
                ? {
                    key: 'edit-disabled',
                    label: args.editLabel,
                    icon: <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
                    onClick: () => undefined,
                    disabled: true,
                    disabledReason: args.noEditReason,
                  }
                : null,
              args.canAddVariant
                ? {
                    key: 'add-variant',
                    label: args.addVariantLabel,
                    icon: <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
                    onClick: () => args.onAddVariant(row.id),
                  }
                : null,
              !args.canAddVariant
                ? {
                    key: 'add-variant-disabled',
                    label: args.addVariantLabel,
                    icon: <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
                    onClick: () => undefined,
                    disabled: true,
                    disabledReason: args.noAddVariantReason,
                  }
                : null,
              args.canOpenAktSverka
                ? {
                    key: 'akt-sverka',
                    label: args.aktSverkaLabel,
                    icon: <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
                    onClick: () => args.onOpenAktSverka(row.id),
                  }
                : null,
              !args.canOpenAktSverka
                ? {
                    key: 'akt-sverka-disabled',
                    label: args.aktSverkaLabel,
                    icon: <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
                    onClick: () => undefined,
                    disabled: true,
                    disabledReason: args.noAktSverkaReason,
                  }
                : null,
              args.canHardDelete
                ? {
                    key: 'hard-delete',
                    label: args.hardDeleteLabel,
                    tone: 'danger' as const,
                    icon: <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M8 6V4h8v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
                    onClick: () => args.onHardDelete(row.id),
                  }
                : null,
              !args.canHardDelete
                ? {
                    key: 'hard-delete-disabled',
                    label: args.hardDeleteLabel,
                    tone: 'danger' as const,
                    icon: <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M8 6V4h8v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
                    onClick: () => undefined,
                    disabled: true,
                    disabledReason: args.noHardDeleteReason,
                  }
                : null,
            ].filter(Boolean) as Array<{
              key: string;
              label: string;
              tone?: 'default' | 'danger';
              icon?: unknown;
              onClick?: () => void;
              disabled?: boolean;
              disabledReason?: string;
            }>
          }
        />
      ),
    },
  ];
}
