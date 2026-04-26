import type { InfoListTableColumn } from '@frontend-nx2/ui';
import type { CustomerTurnoverRow } from '../types/customer-turnover.types';
import { formatCustomerTurnoverMoney } from '../utils/customer-turnover.utils';

export function createCustomerTurnoverColumns(): InfoListTableColumn<CustomerTurnoverRow>[] {
  return [
    {
      key: 'fullName',
      header: 'Ism',
      renderCell: (row: CustomerTurnoverRow) => row.fullName,
    },
    {
      key: 'phone',
      header: 'Telefon',
      renderCell: (row: CustomerTurnoverRow) => row.phone,
    },
    {
      key: 'totalTurnover',
      header: 'Umumiy oborot summasi',
      align: 'right',
      renderCell: (row: CustomerTurnoverRow) =>
        formatCustomerTurnoverMoney(row.totalTurnover),
    },
  ];
}

