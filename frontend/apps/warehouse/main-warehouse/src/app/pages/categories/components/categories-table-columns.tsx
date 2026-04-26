import { ThreeDotsDropdown, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { VisibleCategoryRow } from '../types/categories.types';

type Params = {
  expandedIds: number[];
  onEdit?: (row: VisibleCategoryRow) => void;
  onDelete?: (row: VisibleCategoryRow) => void;
  onToggleHomeVisible?: (row: VisibleCategoryRow) => void;
  isHomeVisibleToggling?: (rowId: number) => boolean;
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('uz-UZ');
}

function formatItemType(value: string) {
  return value === 'product' ? 'Tovar' : 'Kitob';
}

export function buildCategoryColumns({
  expandedIds,
  onDelete,
  onEdit,
  onToggleHomeVisible,
  isHomeVisibleToggling,
}: Params): InfoListTableColumn<VisibleCategoryRow>[] {
  return [
    {
      key: 'name',
      header: "Bo'lim",
      width: '320px',
      renderCell: (row) => {
        const isExpanded = expandedIds.includes(row.id);
        return (
          <div className="flex items-center gap-2" style={{ paddingLeft: row.depth > 0 ? 24 : 0 }}>
            {row.depth > 0 ? (
              <span className="h-px w-4" style={{ backgroundColor: 'var(--color-slate-border)' }} />
            ) : null}
            <Typography as="span" variant="label" tone="title">
              {row.name}
            </Typography>
            {row.hasChildren ? (
              <span className="inline-flex h-5 w-5 items-center justify-center rounded border" style={{ borderColor: 'var(--color-slate-border)' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {isExpanded ? <polyline points="6 15 12 9 18 15" /> : <polyline points="9 6 15 12 9 18" />}
                </svg>
              </span>
            ) : null}
          </div>
        );
      },
    },
    {
      key: 'itemType',
      header: 'Tur',
      width: '120px',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatItemType(row.itemType)}
        </Typography>
      ),
    },
    {
      key: 'linkedCount',
      header: "Bog'langan kitoblar soni",
      width: '220px',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.linkedCount}
        </Typography>
      ),
    },
    {
      key: 'childrenCount',
      header: "Sub bo'limlar",
      width: '120px',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.childrenCount}
        </Typography>
      ),
    },
    {
      key: 'homeVisible',
      header: 'Home',
      width: '100px',
      renderCell: (row) => {
        const checked = row.isHomeVisible === true;
        const isBusy = isHomeVisibleToggling?.(row.id) ?? false;
        return (
          <label
            className="inline-flex cursor-pointer items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <input
              type="checkbox"
              className="h-4 w-4 cursor-pointer rounded border"
              style={{
                accentColor: 'var(--color-cyan-accent)',
                borderColor: 'var(--color-slate-border)',
              }}
              checked={checked}
              disabled={isBusy}
              onChange={() => onToggleHomeVisible?.(row)}
            />
          </label>
        );
      },
    },
    {
      key: 'createdAt',
      header: 'Yaratilgan sana',
      width: '160px',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatDate(row.createdAt)}
        </Typography>
      ),
    },
    {
      key: 'actions',
      header: 'Amallar',
      width: '90px',
      renderCell: (row) => (
        <ThreeDotsDropdown
          triggerAriaLabel="category-row-actions"
          triggerClassName="h-8 w-8 rounded-md"
          items={[
            {
              key: 'edit',
              label: 'Tahrirlash',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ),
              onClick: () => onEdit?.(row),
            },
            {
              key: 'delete',
              label: "O'chirish",
              tone: 'danger',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M3 7h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M5 7h14v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M9 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ),
              onClick: () => onDelete?.(row),
            },
          ]}
        />
      ),
    },
  ];
}
