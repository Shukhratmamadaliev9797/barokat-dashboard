import { InfoListTable, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { OnlineCouponRow } from '../services/online-coupons.api';

type Props = {
  rows: OnlineCouponRow[];
  onDelete?: (row: OnlineCouponRow) => void;
  onRowClick?: (row: OnlineCouponRow) => void;
  onView?: (row: OnlineCouponRow) => void;
  onEdit?: (row: OnlineCouponRow) => void;
  onToggleStatus?: (row: OnlineCouponRow) => void;
};

function formatDate(value?: string | null) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  const monthNames = [
    'Yanvar',
    'Fevral',
    'Mart',
    'Aprel',
    'May',
    'Iyun',
    'Iyul',
    'Avgust',
    'Sentabr',
    'Oktabr',
    'Noyabr',
    'Dekabr',
  ];
  return `${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
}

export function OnlineCouponsTable({
  rows,
  onRowClick,
}: Props) {
  const columns: InfoListTableColumn<OnlineCouponRow>[] = [
    {
      key: 'createdAt',
      header: 'Sana',
      renderCell: (row: OnlineCouponRow) => formatDate(row.createdAt),
    },
    {
      key: 'name',
      header: 'Nomi',
      renderCell: (row: OnlineCouponRow) => row.name || '-',
    },
    {
      key: 'percent',
      header: 'Foiz',
      renderCell: (row: OnlineCouponRow) =>
        row.discountType === 'percent'
          ? `${row.discountValue}%`
          : row.discountValue.toLocaleString('uz-UZ'),
    },
    {
      key: 'startsAt',
      header: 'Boshlanish',
      renderCell: (row: OnlineCouponRow) => formatDate(row.startsAt),
    },
    {
      key: 'endsAt',
      header: 'Tugash',
      renderCell: (row: OnlineCouponRow) => formatDate(row.endsAt),
    },
    {
      key: 'status',
      header: 'Holat',
      renderCell: (row: OnlineCouponRow) => (row.isActiveNow ? 'Faol' : 'Nofaol'),
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row: OnlineCouponRow) => row.id}
      isLoading={false}
      loadingLabel="Promokodlar yuklanmoqda..."
      emptyLabel="Promokodlar topilmadi"
      pageSize={12}
      onRowClick={onRowClick}
    />
  );
}
