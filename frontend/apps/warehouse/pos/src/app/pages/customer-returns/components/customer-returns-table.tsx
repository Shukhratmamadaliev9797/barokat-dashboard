import { useMemo } from 'react';
import { InfoListTable, type InfoListTableColumn, Typography } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import type { SaleDocumentListItem } from '../types/customer-returns.types';
import {
  formatDateTime,
  formatMoney,
  resolveFromRecord,
  statusLabel,
} from '../utils/customer-returns.utils';

type CustomerReturnsTableProps = {
  rows: SaleDocumentListItem[];
  rowIndexMap: Map<number, number>;
  loading: boolean;
};

export function CustomerReturnsTable({
  rows,
  rowIndexMap,
  loading,
}: CustomerReturnsTableProps) {
  const navigate = useNavigate();

  const columns = useMemo<InfoListTableColumn<SaleDocumentListItem>[]>(
    () => [
      {
        key: 'index',
        header: 'T/R',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {rowIndexMap.get(row.id) ?? '-'}
          </Typography>
        ),
      },
      {
        key: 'document',
        header: 'Tartib raqam',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.documentNumber || `SAL-${row.id}`}
          </Typography>
        ),
      },
      {
        key: 'date',
        header: 'Sana',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {formatDateTime(row.createdAt)}
          </Typography>
        ),
      },
      {
        key: 'customer',
        header: 'Xaridor',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {resolveFromRecord(row, ['customerName', 'customerFullName', 'partyName'])}
          </Typography>
        ),
      },
      {
        key: 'warehouse',
        header: 'Ombor',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {resolveFromRecord(row, ['warehouseName', 'warehouse'])}
          </Typography>
        ),
      },
      {
        key: 'total',
        header: 'Umumiy summa',
        align: 'right',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {formatMoney(row.grandTotal)} {row.currency}
          </Typography>
        ),
      },
      {
        key: 'status',
        header: 'Holati',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {statusLabel(row.status)}
          </Typography>
        ),
      },
    ],
    [rowIndexMap],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      isLoading={loading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel="Qaytarish hujjatlari topilmadi."
      onRowClick={(row) => navigate(`/pos/customer-returns/${row.id}`)}
      usePagination
      pageSize={12}
    />
  );
}
