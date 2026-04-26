import { Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { SaleDocumentListItem } from '../types';
import { formatAmount, formatDateTime, resolveDisplayName, resolveSaleId } from '../utils';

export function createSalesHistoryColumns(
  rowIndexMap: Map<number, number>,
): InfoListTableColumn<SaleDocumentListItem>[] {
  return [
    {
      key: 'index',
      header: 'Tartib raqam',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {rowIndexMap.get(row.id) ?? '-'}
        </Typography>
      ),
    },
    {
      key: 'sale-id',
      header: 'Savdo ID',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {resolveSaleId(row)}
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
      key: 'seller',
      header: 'Sotuvchi',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {resolveDisplayName(row, ['sellerName', 'sellerFullName', 'seller', 'createdByName'])}
        </Typography>
      ),
    },
    {
      key: 'customer',
      header: 'Xaridor',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {resolveDisplayName(row, ['customerName', 'customerFullName', 'partyName', 'clientName'])}
        </Typography>
      ),
    },
    {
      key: 'total',
      header: 'Umumiy summa',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatAmount(row.grandTotal, row.currency)}
        </Typography>
      ),
    },
  ];
}
