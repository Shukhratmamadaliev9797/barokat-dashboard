import { InfoListTable, type InfoListTableColumn } from '@frontend-nx2/ui';
import { type ClientRow, formatMoney } from '../utils';

type OnlineAktSverkaClientsTableProps = {
  rows: ClientRow[];
  loading: boolean;
  onRowClick: (row: ClientRow) => void;
};

const clientColumns: InfoListTableColumn<ClientRow>[] = [
  {
    key: 'customerName',
    header: 'Mijoz',
    width: '220px',
    renderCell: (row) => row.customerName,
  },
  {
    key: 'phone',
    header: 'Telefon',
    width: '150px',
    renderCell: (row) => row.phone || '-',
  },
  {
    key: 'email',
    header: 'Email',
    width: '220px',
    renderCell: (row) => row.email || '-',
  },
  {
    key: 'balanceUzs',
    header: 'UZS saldo',
    width: '140px',
    align: 'right',
    renderCell: (row) => formatMoney(row.balanceUzs),
  },
  {
    key: 'balanceUsd',
    header: 'USD saldo',
    width: '140px',
    align: 'right',
    renderCell: (row) => formatMoney(row.balanceUsd),
  },
  {
    key: 'balanceCard',
    header: 'CARD saldo',
    width: '140px',
    align: 'right',
    renderCell: (row) => formatMoney(row.balanceCard),
  },
  {
    key: 'txCount',
    header: 'Amaliyotlar',
    width: '120px',
    align: 'right',
    renderCell: (row) => row.txCount,
  },
];

export function OnlineAktSverkaClientsTable({
  rows,
  loading,
  onRowClick,
}: OnlineAktSverkaClientsTableProps) {
  return (
    <InfoListTable<ClientRow>
      columns={clientColumns}
      rows={rows}
      isLoading={loading}
      rowKey={(row) => row.id}
      emptyLabel="Onlayn mijozlar topilmadi."
      usePagination
      pageSize={12}
      showOrderColumn
      onRowClick={onRowClick}
    />
  );
}
