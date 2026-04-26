import { InfoListTable, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { BranchTransferLineRow } from '../types';
import { formatCurrency } from '../utils';

type BranchesTransferDetailsLinesTableProps = {
  rows: BranchTransferLineRow[];
  loading: boolean;
};

export function BranchesTransferDetailsLinesTable({
  rows,
  loading,
}: BranchesTransferDetailsLinesTableProps) {
  const columns: InfoListTableColumn<BranchTransferLineRow>[] = [
    {
      key: 'rowIndex',
      header: '#',
      width: '72px',
      renderCell: (row: BranchTransferLineRow) => row.rowIndex,
    },
    {
      key: 'bookVariantId',
      header: 'Variant ID',
      renderCell: (row: BranchTransferLineRow) => row.bookVariantId,
    },
    {
      key: 'quantity',
      header: 'Miqdor',
      align: 'right',
      renderCell: (row: BranchTransferLineRow) => row.quantity,
    },
    {
      key: 'incomingUnitPrice',
      header: 'Kirim narxi',
      align: 'right',
      renderCell: (row: BranchTransferLineRow) =>
        formatCurrency(Number(row.incomingUnitPrice ?? 0)),
    },
    {
      key: 'branchSalePrice',
      header: 'Chakana narx',
      align: 'right',
      renderCell: (row: BranchTransferLineRow) =>
        formatCurrency(Number(row.branchSalePrice ?? 0)),
    },
    {
      key: 'branchRetailPrice',
      header: '3 narx',
      align: 'right',
      renderCell: (row: BranchTransferLineRow) =>
        formatCurrency(Number(row.branchRetailPrice ?? 0)),
    },
    {
      key: 'lineTotalIncoming',
      header: 'Umumiy summa',
      align: 'right',
      renderCell: (row: BranchTransferLineRow) =>
        formatCurrency(Number(row.lineTotalIncoming ?? 0)),
    },
  ];

  return (
    <>
      <div className="mb-3 flex items-center justify-between gap-3">
        <Typography variant="label" tone="title">
          Mahsulotlar ro'yxati
        </Typography>
      </div>

      <InfoListTable
        columns={columns}
        rows={rows}
        rowKey={(row: BranchTransferLineRow) => row.id}
        isLoading={loading}
        loadingLabel="Yuklanmoqda..."
        emptyLabel="Qatorlar topilmadi"
        showOrderColumn={false}
        showCodeColumn={false}
        usePagination={false}
      />
    </>
  );
}
