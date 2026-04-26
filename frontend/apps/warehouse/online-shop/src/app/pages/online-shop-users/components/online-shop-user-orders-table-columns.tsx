import { Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';
import { formatDate, formatMoney } from '../../online-orders/utils/online-orders.utils';

function resolveOrderStatusLabel(status?: OnlineOrderRow['statusCode']): string {
  if (status === 'paid') return "To'langan";
  if (status === 'delivered') return 'Yetkazilgan';
  if (status === 'failed') return 'Muvaffaqiyatsiz';
  if (status === 'cancelled') return 'Bekor qilingan';
  if (status === 'returned') return 'Qaytarilgan';
  return 'Yangi';
}

export function buildOnlineShopUserOrderColumns(
  rowIndexMap: Map<number, number>,
): InfoListTableColumn<OnlineOrderRow>[] {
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
      key: 'date',
      header: 'Sana',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatDate(row.createdAt)}
        </Typography>
      ),
    },
    {
      key: 'document',
      header: 'Buyurtma raqami',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.documentNumber}
        </Typography>
      ),
    },
    {
      key: 'status',
      header: 'Holat',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {resolveOrderStatusLabel(row.statusCode)}
        </Typography>
      ),
    },
    {
      key: 'deliveryType',
      header: 'Yetkazib berish turi',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.deliveryType === 'pickup' ? 'Olib ketish' : 'Uyga yetkazish'}
        </Typography>
      ),
    },
    {
      key: 'sum',
      header: 'Summasi',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatMoney(row.totalAmount)}
        </Typography>
      ),
    },
  ];
}

