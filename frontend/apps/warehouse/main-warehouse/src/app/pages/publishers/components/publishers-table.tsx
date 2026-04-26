import {
  InfoListTable,
  ThreeDotsDropdown,
  type InfoListTableColumn,
  Typography,
} from '@frontend-nx2/ui';
import type { PublisherRow } from '../types/publishers.types';

type PublishersTableProps = {
  rows: PublisherRow[];
  isLoading: boolean;
  onRowOpen?: (row: PublisherRow) => void;
  onEdit?: (row: PublisherRow) => void;
  onDelete?: (row: PublisherRow) => void;
  currentPage?: number;
  onPageChange?: (page: number) => void;
};

export function PublishersTable({
  rows,
  isLoading,
  onRowOpen,
  onEdit,
  onDelete,
  currentPage,
  onPageChange,
}: PublishersTableProps) {
  const columns: InfoListTableColumn<PublisherRow>[] = [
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
      header: 'Nashriyot',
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
      key: 'itemType',
      header: 'Turi',
      width: '140px',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.itemType === 'product' ? 'Tovar' : 'Kitob'}
        </Typography>
      ),
    },
    {
      key: 'linkedItemsCount',
      header: "Bog'langan",
      width: '220px',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {Number(row.linkedItemsCount ?? 0)}
        </Typography>
      ),
    },
    {
      key: 'actions',
      header: 'Amallar',
      width: '90px',
      renderCell: (row) => (
        <ThreeDotsDropdown
          triggerAriaLabel="publisher-row-actions"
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
      loadingLabel="Nashriyotlar yuklanmoqda..."
      emptyLabel="Nashriyotlar topilmadi"
      onRowClick={onRowOpen}
      pageSize={12}
      currentPage={currentPage}
      onPageChange={onPageChange}
    />
  );
}
