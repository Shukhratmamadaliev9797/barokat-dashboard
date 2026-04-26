import {
  Checkbox,
  InfoListTable,
  ThreeDotsDropdown,
  type InfoListTableColumn,
  Typography,
} from '@frontend-nx2/ui';
import type { AuthorRow } from '../types/authors.types';

type AuthorsTableProps = {
  rows: AuthorRow[];
  isLoading: boolean;
  onRowOpen?: (row: AuthorRow) => void;
  onEdit?: (row: AuthorRow) => void;
  onDelete?: (row: AuthorRow) => void;
  isTopUpdatingIds?: Set<number>;
  onToggleTop?: (row: AuthorRow, nextValue: boolean) => void;
  currentPage?: number;
  onPageChange?: (page: number) => void;
};

export function AuthorsTable({
  rows,
  isLoading,
  onRowOpen,
  onEdit,
  onDelete,
  isTopUpdatingIds,
  onToggleTop,
  currentPage,
  onPageChange,
}: AuthorsTableProps) {
  const columns: InfoListTableColumn<AuthorRow>[] = [
    {
      key: 'id',
      header: '#',
      width: '72px',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.id}
        </Typography>
      ),
    },
    {
      key: 'name',
      header: 'Muallif',
      width: '340px',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.name}
        </Typography>
      ),
    },
    {
      key: 'image',
      header: 'Rasm',
      width: '120px',
      renderCell: (row) => (
        <Typography
          as="span"
          variant="label"
          tone={row.imageUrl ? 'title' : 'muted'}
        >
          {row.imageUrl ? 'Bor' : "Yo'q"}
        </Typography>
      ),
    },
    {
      key: 'isTop',
      header: 'Top muallif',
      width: '140px',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.isTop ? 'Ha' : "Yo'q"}
        </Typography>
      ),
    },
    {
      key: 'linkedBooksCount',
      header: 'Kitoblar',
      width: '220px',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {Number(row.linkedBooksCount ?? 0)}
        </Typography>
      ),
    },
    {
      key: 'topToggle',
      header: 'Top qilish',
      width: '160px',
      renderCell: (row) => (
        <div className="inline-flex items-center gap-2">
          <Checkbox
            aria-label={`top-toggle-${row.id}`}
            checked={Boolean(row.isTop)}
            disabled={Boolean(isTopUpdatingIds?.has(row.id))}
            onChange={(checked) => onToggleTop?.(row, checked)}
          />
          {isTopUpdatingIds?.has(row.id) ? (
            <Typography as="span" variant="caption" tone="muted">
              Saqlanmoqda...
            </Typography>
          ) : null}
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Amallar',
      width: '90px',
      renderCell: (row) => (
        <ThreeDotsDropdown
          triggerAriaLabel="author-row-actions"
          triggerClassName="h-8 w-8 rounded-md"
          items={[
            {
              key: 'edit',
              label: 'Tahrirlash',
              icon: (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    d="M12 20h9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
              onClick: () => onEdit?.(row),
            },
            {
              key: 'delete',
              label: "O'chirish",
              tone: 'danger',
              icon: (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    d="M3 7h18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5 7h14v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 11h6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
              onClick: () => onDelete?.(row),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      isLoading={isLoading}
      loadingLabel="Mualliflar yuklanmoqda..."
      emptyLabel="Mualliflar topilmadi"
      onRowClick={onRowOpen}
      pageSize={12}
      currentPage={currentPage}
      onPageChange={onPageChange}
    />
  );
}
