import { Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { SaleDocumentListItem } from '../types';
import { formatDateTime, formatMoney, resolveFromRecord, statusLabel } from '../utils';

export function createCustomerReturnsColumns(
  rowIndexMap: Map<number, number>,
): InfoListTableColumn<SaleDocumentListItem>[] {
  return [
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
  ];
}
