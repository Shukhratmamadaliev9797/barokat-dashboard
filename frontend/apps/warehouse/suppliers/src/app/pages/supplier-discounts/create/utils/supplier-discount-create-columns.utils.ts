import type { InfoListTableColumn } from '@frontend-nx2/ui';
import type { DiscountLine, IncomingLine } from '../types';
import { formatMoney, formatQuantity } from './supplier-discount-create-format.utils';

export function getIncomingLinesColumns(): InfoListTableColumn<IncomingLine>[] {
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
      key: 'totalAmount',
      header: 'Umumiy kirim summasi',
      align: 'right',
      renderCell: (row) => formatMoney(row.totalAmount),
    },
  ];
}

export function getDiscountedLinesColumns(): InfoListTableColumn<DiscountLine>[] {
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
