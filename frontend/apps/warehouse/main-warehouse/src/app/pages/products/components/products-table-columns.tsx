import { Checkbox, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { InventoryListRow } from '../../books/services/inventory-data.api';
import { ProductsRowActions } from './products-row-actions';
import { normalizeApiBaseUrl } from '../../books/create/utils/inventory-add-book.shared';

type Params = {
  editLabel: string;
  hardDeleteLabel: string;
  onEdit: (id: number) => void;
  onOpenAktSverka: (id: number) => void;
  onHardDelete: (id: number) => void;
  onToggleHideFromWebApp: (id: number, checked: boolean) => void;
};

export function buildProductsColumns({
  editLabel,
  hardDeleteLabel,
  onEdit,
  onOpenAktSverka,
  onHardDelete,
  onToggleHideFromWebApp,
}: Params): InfoListTableColumn<InventoryListRow>[] {
  const formatNumber = (value: number) => Number(value ?? 0).toLocaleString('ru-RU');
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
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.code || '-'}
        </Typography>
      ),
    },
    {
      key: 'title',
      header: 'Tovar nomi',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.title}
        </Typography>
      ),
    },
    {
      key: 'mainCategory',
      header: 'Asosiy kategoriya',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.mainCategory}
        </Typography>
      ),
    },
    {
      key: 'hideFromWebApp',
      header: "Web/Ilovadan o'chirish",
      renderCell: (row) => (
        <div className="flex items-center gap-2">
          <Checkbox
            aria-label={`hide-from-web-mobile-app-${row.id}`}
            checked={Boolean(row.hideFromWebApp)}
            onChange={(checked) => onToggleHideFromWebApp(row.id, checked)}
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
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.batchCount}
        </Typography>
      ),
    },
    {
      key: 'totalStock',
      header: 'Qoldiq',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatNumber(row.totalStock)}
        </Typography>
      ),
    },
    {
      key: 'barcode',
      header: 'Shtrix kod',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.barcode}
        </Typography>
      ),
    },
    {
      key: 'actions',
      header: 'Amallar',
      renderCell: (row) => (
        <ProductsRowActions
          row={row}
          editLabel={editLabel}
          hardDeleteLabel={hardDeleteLabel}
          onEdit={onEdit}
          onOpenAktSverka={onOpenAktSverka}
          onHardDelete={onHardDelete}
        />
      ),
    },
  ];
}
