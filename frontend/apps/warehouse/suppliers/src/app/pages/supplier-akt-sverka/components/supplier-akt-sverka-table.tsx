import { InfoListTable, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { SupplierItem } from '../types';

type SupplierAktSverkaTableProps = {
  rows: SupplierItem[];
  loading: boolean;
  onRowOpen: (supplierId: number) => void;
};

export function SupplierAktSverkaTable({
  rows,
  loading,
  onRowOpen,
}: SupplierAktSverkaTableProps) {
  const columns: InfoListTableColumn<SupplierItem>[] = [
    {
      key: 'index',
      header: '#',
      width: '72px',
      renderCell: (row) => String(rows.findIndex((item) => item.id === row.id) + 1),
    },
    {
      key: 'name',
      header: "Ta'minotchi",
      renderCell: (row) => row.name || '-',
    },
    {
      key: 'telephone',
      header: 'Telefon',
      renderCell: (row) => row.telephone || '-',
    },
    {
      key: 'telephone2',
      header: "Qo'shimcha telefon",
      renderCell: (row) => row.telephone2 || '-',
    },
    {
      key: 'address',
      header: 'Manzil',
      renderCell: (row) => row.address || '-',
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      isLoading={loading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel="Ta'minotchilar topilmadi"
      onRowClick={(row) => onRowOpen(row.id)}
    />
  );
}
