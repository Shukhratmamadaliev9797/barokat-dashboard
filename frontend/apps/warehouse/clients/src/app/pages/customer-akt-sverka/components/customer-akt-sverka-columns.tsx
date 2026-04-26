import type { InfoListTableColumn } from '@frontend-nx2/ui';
import type { ClientItem } from '../../../services/clients.api';

export function createCustomerAktSverkaColumns(
  rows: ClientItem[],
): InfoListTableColumn<ClientItem>[] {
  return [
    {
      key: 'index',
      header: '#',
      width: '72px',
      renderCell: (row: ClientItem) =>
        String(rows.findIndex((item) => item.id === row.id) + 1),
    },
    {
      key: 'name',
      header: 'Xaridor',
      renderCell: (row: ClientItem) =>
        `${row.name ?? ''} ${row.surname ?? ''}`.trim() || '-',
    },
    {
      key: 'telephone',
      header: 'Telefon',
      renderCell: (row: ClientItem) => row.telephone || '-',
    },
    {
      key: 'telephone2',
      header: "Qo'shimcha telefon",
      renderCell: (row: ClientItem) => row.telephone2 || '-',
    },
    {
      key: 'address',
      header: 'Manzil',
      renderCell: (row: ClientItem) => row.address || '-',
    },
  ];
}
