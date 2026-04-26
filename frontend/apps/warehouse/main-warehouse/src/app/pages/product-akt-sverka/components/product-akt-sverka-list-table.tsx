import { InfoListTable, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { ProductAktSverkaListRow } from '../services/product-akt-sverka.api';
import { formatStock, kindLabel } from '../utils/product-akt-sverka-list.utils';

type Props = {
  rows: ProductAktSverkaListRow[];
  loading: boolean;
  onOpenRow: (id: number) => void;
};

export function ProductAktSverkaListTable({ rows, loading, onOpenRow }: Props) {
  const columns: InfoListTableColumn<ProductAktSverkaListRow>[] = [
    {
      key: 'index',
      header: '#',
      width: '72px',
      renderCell: (row) => String(rows.findIndex((item) => item.id === row.id) + 1),
    },
    {
      key: 'title',
      header: 'Mahsulot',
      renderCell: (row) => row.title,
    },
    {
      key: 'kind',
      header: 'Turi',
      width: '120px',
      renderCell: (row) => kindLabel(row.itemType),
    },
    {
      key: 'stock',
      header: 'Qoldiq',
      align: 'right',
      width: '140px',
      renderCell: (row) => formatStock(row.totalStock),
    },
    {
      key: 'code',
      header: 'Kod',
      width: '180px',
      renderCell: (row) => row.code || '-',
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      isLoading={loading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel="Mahsulot topilmadi"
      onRowClick={(row) => onOpenRow(row.id)}
    />
  );
}
