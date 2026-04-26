import { InfoListTable, type InfoListTableColumn } from '@frontend-nx2/ui';
import { formatDateTime, formatMoney, type TransactionRow } from '../utils';

type OnlineAktSverkaTransactionsTableProps = {
  rows: TransactionRow[];
  loading: boolean;
};

const txColumns: InfoListTableColumn<TransactionRow>[] = [
  {
    key: 'transactionDate',
    header: 'Sana',
    width: '170px',
    renderCell: (row) => formatDateTime(row.transactionDate),
  },
  { key: 'type', header: 'Type', width: '180px', renderCell: (row) => row.type || '-' },
  {
    key: 'direction',
    header: "Yo'nalish",
    width: '120px',
    renderCell: (row) => row.direction,
  },
  {
    key: 'currency',
    header: 'Valyuta',
    width: '100px',
    renderCell: (row) => row.currency,
  },
  {
    key: 'amount',
    header: 'Summa',
    width: '140px',
    align: 'right',
    renderCell: (row) => formatMoney(row.amount),
  },
  {
    key: 'referenceType',
    header: 'Reference',
    width: '220px',
    renderCell: (row) =>
      row.referenceId
        ? `${row.referenceType || '-'} #${row.referenceId}`
        : row.referenceType || '-',
  },
  { key: 'notes', header: 'Izoh', width: '260px', renderCell: (row) => row.notes || '-' },
];

export function OnlineAktSverkaTransactionsTable({
  rows,
  loading,
}: OnlineAktSverkaTransactionsTableProps) {
  return (
    <InfoListTable<TransactionRow>
      columns={txColumns}
      rows={rows}
      isLoading={loading}
      rowKey={(row) => row.id}
      emptyLabel="Transaction topilmadi."
      usePagination
      pageSize={12}
      showOrderColumn
    />
  );
}
