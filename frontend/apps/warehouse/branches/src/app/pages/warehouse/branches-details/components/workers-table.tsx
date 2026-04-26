import {
  InfoListTable,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { BranchWorkerItem } from '../../../../services/branches.api';
import { formatDate } from '../utils';

type BranchesDetailsWorkersTableProps = {
  workers: BranchWorkerItem[];
};

export function BranchesDetailsWorkersTable({
  workers,
}: BranchesDetailsWorkersTableProps) {
  const columns = useMemo<InfoListTableColumn<BranchWorkerItem>[]>(
    () => [
      {
        key: 'username',
        header: 'Username',
        renderCell: (row: BranchWorkerItem) => (
          <Typography as="span" variant="label" tone="title">
            {row.username || '-'}
          </Typography>
        ),
      },
      {
        key: 'employee',
        header: 'Hodim',
        renderCell: (row: BranchWorkerItem) => {
          const fullName = [row.name, row.surname].filter(Boolean).join(' ');
          return (
            <Typography as="span" variant="label" tone="title">
              {fullName || '-'}
            </Typography>
          );
        },
      },
      {
        key: 'role',
        header: 'Rol',
        renderCell: (row: BranchWorkerItem) => (
          <Typography as="span" variant="label" tone="title">
            {row.role?.name || '-'}
          </Typography>
        ),
      },
      {
        key: 'phone',
        header: 'Telefon',
        renderCell: (row: BranchWorkerItem) => (
          <Typography as="span" variant="label" tone="title">
            {row.phoneNumber || '-'}
          </Typography>
        ),
      },
      {
        key: 'email',
        header: 'Email',
        renderCell: (row: BranchWorkerItem) => (
          <Typography as="span" variant="label" tone="title">
            {row.email || '-'}
          </Typography>
        ),
      },
      {
        key: 'createdAt',
        header: 'Yaratilgan',
        renderCell: (row: BranchWorkerItem) => (
          <Typography as="span" variant="label" tone="title">
            {formatDate(row.createdAt)}
          </Typography>
        ),
      },
    ],
    [],
  );

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        Shu fillialga bog'langan hodimlar
      </Typography>
      <InfoListTable
        columns={columns}
        rows={workers}
        rowKey={(row: BranchWorkerItem) => row.id}
        emptyLabel="Hozircha bog'langan hodimlar yo'q"
        usePagination
        pageSize={12}
        showOrderColumn={false}
      />
    </div>
  );
}
