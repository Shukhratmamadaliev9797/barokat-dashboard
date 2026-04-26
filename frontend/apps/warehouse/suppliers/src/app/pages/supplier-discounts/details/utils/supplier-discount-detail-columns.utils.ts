import type { InfoListTableColumn } from '@frontend-nx2/ui';
import type { DiscountLineView } from '../types';
import { formatMoney, formatQuantity } from './supplier-discount-detail-format.utils';

export function getIncomingLinesColumns(): InfoListTableColumn<DiscountLineView>[] {
  return [
    {
      key: 'title',
      header: 'Mahsulot nomi',
      renderCell: (row) => row.title,
    },
    {
      key: 'quantity',
      header: 'Miqdor',
      align: 'right',
      renderCell: (row) => formatQuantity(row.quantity, row.unit),
    },
    {
      key: 'oldPrice',
      header: 'Kirim narxi',
      align: 'right',
      renderCell: (row) => formatMoney(row.oldPrice),
    },
    {
      key: 'oldTotalAmount',
      header: 'Umumiy kirim summasi',
      align: 'right',
      renderCell: (row) => formatMoney(row.oldTotalAmount),
    },
  ];
}

export function getDiscountedLinesColumns(): InfoListTableColumn<DiscountLineView>[] {
  return [
    {
      key: 'title',
      header: 'Mahsulot nomi',
      renderCell: (row) => row.title,
    },
    {
      key: 'quantity',
      header: 'Miqdor',
      align: 'right',
      renderCell: (row) => formatQuantity(row.quantity, row.unit),
    },
    {
      key: 'newPrice',
      header: 'Kirim narxi',
      align: 'right',
      renderCell: (row) => formatMoney(row.newPrice),
    },
    {
      key: 'newTotalAmount',
      header: 'Umumiy kirim summasi',
      align: 'right',
      renderCell: (row) => formatMoney(row.newTotalAmount),
    },
  ];
}
