import { useMemo } from 'react';
import {
  InfoListTable,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { WorkerItem } from '../types';
import { formatMoney } from '../utils';

type WorkerAktSverkaTableProps = {
  rows: WorkerItem[];
  loading: boolean;
  onRowClick: (row: WorkerItem) => void;
};

export function WorkerAktSverkaTable({
  rows,
  loading,
  onRowClick,
}: WorkerAktSverkaTableProps) {
  const columns = useMemo<InfoListTableColumn<WorkerItem>[]>(
    () => [
      {
        key: 'name',
        header: 'Hodim',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.name}
          </Typography>
        ),
      },
      {
        key: 'phone',
        header: 'Telefon',
        renderCell: (row) => row.phoneNumber || '-',
      },
      {
        key: 'salary',
        header: 'Oylik',
        align: 'right',
        renderCell: (row) => formatMoney(row.monthlySalary, 'UZS'),
      },
      {
        key: 'uzsBalance',
        header: "So'm saldo",
        align: 'right',
        renderCell: (row) => formatMoney(row.uzsBalance, 'UZS'),
      },
      {
        key: 'usdBalance',
        header: 'Dollar saldo',
        align: 'right',
        renderCell: (row) => formatMoney(row.usdBalance, 'USD'),
      },
    ],
    [],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      isLoading={loading}
      emptyLabel="Hodimlar topilmadi"
      onRowClick={onRowClick}
    />
  );
}

