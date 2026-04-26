import {
  DeleteIcon,
  EditIcon,
  InfoListTable,
  ThreeDotsDropdown,
  UsersIcon,
  EyeIcon,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { CustomerRefundRow } from '../../types/customer-refunds.types';

type CustomerRefundsTableProps = {
  rows: CustomerRefundRow[];
  loading: boolean;
  onRowClick: (row: CustomerRefundRow) => void;
  onOpenClient: (row: CustomerRefundRow) => void;
  onOpenActSverka: (row: CustomerRefundRow) => void;
  onEdit: (row: CustomerRefundRow) => void;
  onDelete: (row: CustomerRefundRow) => void;
};

export function CustomerRefundsTable({
  rows,
  loading,
  onRowClick,
  onOpenClient,
  onOpenActSverka,
  onEdit,
  onDelete,
}: CustomerRefundsTableProps) {
  const columns = useMemo<InfoListTableColumn<CustomerRefundRow>[]>(
    () => [
      {
        key: 'paymentDate',
        header: 'Sana',
        renderCell: (row: CustomerRefundRow) => row.date || '-',
      },
      {
        key: 'documentNumber',
        header: 'Hujjat raqami',
        renderCell: (row: CustomerRefundRow) => row.documentNumber || '-',
      },
      {
        key: 'clientName',
        header: 'Xaridor',
        renderCell: (row: CustomerRefundRow) => row.clientName || '-',
      },
      {
        key: 'paymentType',
        header: "To'lov turi",
        renderCell: (row: CustomerRefundRow) =>
          row.paymentType === 'DOLLAR'
            ? 'Dollar'
            : row.paymentType === 'KARTA'
              ? 'Karta'
              : "So'm",
      },
      {
        key: 'customerAmount',
        header: "To'lov summasi",
        renderCell: (row: CustomerRefundRow) =>
          Number(row.amount || 0).toLocaleString('ru-RU'),
      },
      {
        key: 'actions',
        header: 'Amallar',
        align: 'center',
        renderCell: (row: CustomerRefundRow) => (
          <div
            className="flex justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <ThreeDotsDropdown
              triggerAriaLabel={`customer-refund-actions-${row.id}`}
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
    ],
    [onDelete, onEdit, onOpenActSverka, onOpenClient],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row: CustomerRefundRow) => row.id}
      emptyLabel={loading ? 'Yuklanmoqda...' : "Xaridor qayta to'lovlari topilmadi"}
      onRowClick={onRowClick}
    />
  );
}
