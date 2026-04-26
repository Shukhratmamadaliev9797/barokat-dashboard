import {
  DeleteIcon,
  EditIcon,
  EyeIcon,
  ThreeDotsDropdown,
  UsersIcon,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { CustomerPaymentItem } from '../../../services/clients.api';
import {
  formatCustomerPaymentAmount,
  formatCustomerPaymentDateTime,
} from '../utils/customer-payments-format.utils';

type Labels = {
  paymentType: Record<string, string>;
  status: Record<string, string>;
};

export function createCustomerPaymentColumns(
  t: (key: string) => string,
  labels: Labels,
  onOpenClient: (row: CustomerPaymentItem) => void,
  onOpenActSverka: (row: CustomerPaymentItem) => void,
  onEdit: (row: CustomerPaymentItem) => void,
  onDelete: (row: CustomerPaymentItem) => void,
): InfoListTableColumn<CustomerPaymentItem>[] {
  return [
    {
      key: 'paymentDate',
      header: t('app.clients.customerPayment.table.columns.date'),
      renderCell: (row: CustomerPaymentItem) =>
        formatCustomerPaymentDateTime(row.paymentDate),
    },
    {
      key: 'documentNumber',
      header: 'Hujjat raqami',
      renderCell: (row: CustomerPaymentItem) => row.documentNumber || '-',
    },
    {
      key: 'clientName',
      header: t('app.clients.customerPayment.table.columns.client'),
      renderCell: (row: CustomerPaymentItem) =>
        row.clientName || t('app.clients.customerPayment.table.clientUnknown'),
    },
    {
      key: 'paymentType',
      header: t('app.clients.customerPayment.table.columns.paymentType'),
      renderCell: (row: CustomerPaymentItem) =>
        labels.paymentType[row.paymentType] ?? row.paymentType,
    },
    {
      key: 'customerAmount',
      header: t('app.clients.customerPayment.table.columns.amount'),
      renderCell: (row: CustomerPaymentItem) =>
        formatCustomerPaymentAmount(row.customerAmount, row.paymentType),
    },
    {
      key: 'actions',
      header: 'Amallar',
      align: 'center',
      renderCell: (row: CustomerPaymentItem) => (
        <div
          className="flex justify-center"
          onClick={(event) => event.stopPropagation()}
        >
          <ThreeDotsDropdown
            triggerAriaLabel={`customer-payment-actions-${row.id}`}
            triggerClassName="h-8 w-8 rounded-md"
            items={[
              {
                key: 'client',
                label: 'Xaridor',
                icon: <UsersIcon size={14} className="text-[var(--color-green)]" />,
                onClick: () => onOpenClient(row),
              },
              {
                key: 'act-sverka',
                label: 'Akt-sverka',
                icon: <EyeIcon size={14} />,
                onClick: () => onOpenActSverka(row),
              },
              {
                key: 'edit',
                label: 'Tahrirlash',
                icon: <EditIcon size={14} />,
                onClick: () => onEdit(row),
              },
              {
                key: 'delete',
                label: "O'chirish",
                icon: <DeleteIcon size={14} />,
                tone: 'danger',
                onClick: () => onDelete(row),
              },
            ]}
          />
        </div>
      ),
    },
  ];
}
