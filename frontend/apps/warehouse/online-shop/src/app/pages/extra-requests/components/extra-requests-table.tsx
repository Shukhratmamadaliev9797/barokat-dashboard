import { InfoListTable, type InfoListTableColumn, Typography } from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { ContactMessageRow } from '../hooks/use-extra-requests-page';
import { formatDate, statusView } from '../utils/extra-requests-page.utils';

type Props = {
  rows: ContactMessageRow[];
  onOpenDetails: (id: number) => void;
};

export function ExtraRequestsTable({ rows, onOpenDetails }: Props) {
  const columns = useMemo<InfoListTableColumn<ContactMessageRow>[]>(
    () => [
      {
        key: 'id',
        header: '#',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.id}
          </Typography>
        ),
      },
      {
        key: 'customerName',
        header: 'Mijoz',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.customerName}
          </Typography>
        ),
      },
      {
        key: 'contact',
        header: 'Aloqa',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.contact}
          </Typography>
        ),
      },
      {
        key: 'message',
        header: 'Xabar',
        renderCell: (row) => (
          <span
            className="block max-w-[520px] overflow-hidden text-ellipsis whitespace-nowrap"
            title={row.message}
          >
            <Typography as="span" variant="label" tone="title">
              {row.message}
            </Typography>
          </span>
        ),
      },
      {
        key: 'status',
        header: 'Status',
        renderCell: (row) => {
          const view = statusView(row.status);
          return (
            <Typography as="span" variant="caption" tone={view.tone}>
              {view.label}
            </Typography>
          );
        },
      },
      {
        key: 'createdAt',
        header: 'Sana',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {formatDate(row.createdAt)}
          </Typography>
        ),
      },
    ],
    [],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      emptyLabel="So'rovlar topilmadi"
      onRowClick={(row) => onOpenDetails(row.id)}
      usePagination
      pageSize={12}
    />
  );
}
