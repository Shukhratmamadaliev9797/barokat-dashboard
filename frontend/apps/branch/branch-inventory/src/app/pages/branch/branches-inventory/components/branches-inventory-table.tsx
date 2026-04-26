import { InfoListTable, type InfoListTableColumn } from '@frontend-nx2/ui';
import { formatMoney } from '../utils';

type InventoryRow = {
  id: number;
  bookVariantId: number;
  productName: string;
  onHandQuantity?: number | string | null;
  warehousePurchasePrice?: number | string | null;
  sellingPrice?: number | string | null;
};

type BranchesInventoryTableProps = {
  rows: InventoryRow[];
  loading: boolean;
  error: string;
  totalItems: number;
  tableHeightClass: string;
  onRowClick?: (row: InventoryRow) => void;
};

export function BranchesInventoryTable({
  rows,
  loading,
  error,
  totalItems: _totalItems,
  tableHeightClass: _tableHeightClass,
  onRowClick,
}: BranchesInventoryTableProps) {
  const columns: InfoListTableColumn<InventoryRow>[] = [
    {
      key: 'productName',
      header: 'Mahsulot',
      renderCell: (row) => row.productName,
    },
    {
      key: 'onHandQuantity',
      header: 'Qoldiq',
      align: 'right',
      renderCell: (row) => formatMoney(Number(row.onHandQuantity || 0)),
    },
    {
      key: 'warehousePurchasePrice',
      header: 'Ombordan olingan narx',
      align: 'right',
      renderCell: (row) => formatMoney(Number(row.warehousePurchasePrice || 0)),
    },
    {
      key: 'salePrice',
      header: 'Sotish narxi',
      align: 'right',
      renderCell: (row) =>
        row.sellingPrice == null || row.sellingPrice === ''
          ? <span className="text-xs opacity-65">-</span>
          : formatMoney(Number(row.sellingPrice)),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'center',
      renderCell: () => <span className="text-xs opacity-65">-</span>,
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={error ? [] : rows}
      rowKey={(row) => row.id}
      onRowClick={onRowClick}
      isLoading={loading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel={error || "Hozircha yetkazilgan inventar topilmadi"}
      showCodeColumn={false}
    />
  );
}
