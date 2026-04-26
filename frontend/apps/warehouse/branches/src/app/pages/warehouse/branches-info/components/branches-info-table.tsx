import { InfoListTable, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { BranchItem } from '../../../../services/branches.api';
import { branchAddressLabel } from '../utils';
import { BranchRowActionsMenu } from './branch-row-actions-menu';

type Props = {
  rows: BranchItem[];
  loading: boolean;
  rowIndexMap: Map<number, number>;
  onRowClick: (row: BranchItem) => void;
  onEdit: (row: BranchItem) => void;
  onOpenAktSverka: (row: BranchItem) => void;
  onDelete: (row: BranchItem) => void;
};

export function BranchesInfoTable({
  rows,
  loading,
  rowIndexMap,
  onRowClick,
  onEdit,
  onOpenAktSverka,
  onDelete,
}: Props) {
  const columns = useMemo<InfoListTableColumn<BranchItem>[]>(
    () => [
      {
        key: 'index',
        header: 'Tartib raqam',
        renderCell: (row: BranchItem) => (
          <Typography as="span" variant="label" tone="title">
            {rowIndexMap.get(row.id) ?? '-'}
          </Typography>
        ),
      },
      {
        key: 'name',
        header: 'Fillial nomi',
        renderCell: (row: BranchItem) => (
          <Typography as="span" variant="label" tone="title">
            {row.name}
          </Typography>
        ),
      },
      {
        key: 'address',
        header: 'Manzil',
        renderCell: (row: BranchItem) => (
          <Typography as="span" variant="label" tone="title">
            {branchAddressLabel(row)}
          </Typography>
        ),
      },
      {
        key: 'phone',
        header: 'Telefon',
        renderCell: (row: BranchItem) => (
          <Typography as="span" variant="label" tone="title">
            {row.phoneNumber ?? '-'}
          </Typography>
        ),
      },
      {
        key: 'actions',
        header: 'Amallar',
        width: '92px',
        renderCell: (row: BranchItem) => (
          <BranchRowActionsMenu
            row={row}
            onEdit={onEdit}
            onOpenAktSverka={onOpenAktSverka}
            onDelete={onDelete}
          />
        ),
      },
    ],
    [onDelete, onEdit, onOpenAktSverka, rowIndexMap],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row: BranchItem) => row.id}
      isLoading={loading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel="Hozircha filliallar yo'q"
      onRowClick={onRowClick}
      usePagination
      pageSize={12}
    />
  );
}
