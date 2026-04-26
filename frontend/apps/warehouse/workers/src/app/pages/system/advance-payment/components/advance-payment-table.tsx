import { useMemo } from 'react';
import {
  DeleteIcon,
  EditIcon,
  EyeIcon,
  InfoListTable,
  ThreeDotsDropdown,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { AdvancePayment } from '../../services/system-access.api';
import { formatMoney } from '../utils/advance-payment.utils';

type AdvancePaymentTableProps = {
  rows: AdvancePayment[];
  isLoading: boolean;
  onView: (row: AdvancePayment) => void;
  onEdit: (row: AdvancePayment) => void;
  onDelete: (row: AdvancePayment) => void;
  onActSverka: (row: AdvancePayment) => void;
};

export function AdvancePaymentTable({
  rows,
  isLoading,
  onView,
  onEdit,
  onDelete,
  onActSverka,
}: AdvancePaymentTableProps) {
  const columns = useMemo<InfoListTableColumn<AdvancePayment>[]>(
    () => [
      {
        key: 'paymentDate',
        header: 'Sana',
        renderCell: (row: AdvancePayment) => (
          <Typography as="span" variant="label" tone="title">
            {new Date(row.paymentDate).toLocaleString('uz-UZ')}
          </Typography>
        ),
      },
      {
        key: 'employeeName',
        header: 'Hodim',
        renderCell: (row: AdvancePayment) => (
          <Typography as="span" variant="label" tone="title">
            {row.employeeName}
          </Typography>
        ),
      },
      {
        key: 'entryType',
        header: "To'lov turi",
        renderCell: (row: AdvancePayment) => (
          <Typography as="span" variant="label" tone="title">
            {row.entryType === 'salary' ? "Oylik to'lovi" : "Avans to'lovi"}
          </Typography>
        ),
      },
      {
        key: 'amount',
        header: "To'langan summa",
        align: 'right',
        renderCell: (row: AdvancePayment) => (
          <Typography as="span" variant="label" tone="title">
            {formatMoney(Number(row.amount ?? 0))}
          </Typography>
        ),
      },
      {
        key: 'paidByUser',
        header: 'Foydalanuvchi',
        renderCell: (row: AdvancePayment) => (
          <Typography as="span" variant="label" tone="title">
            {row.paidByUser || '-'}
          </Typography>
        ),
      },
      {
        key: 'actions',
        header: 'Amallar',
        width: '84px',
        align: 'center',
        renderCell: (row: AdvancePayment) => (
          <ThreeDotsDropdown
            triggerAriaLabel={`advance-payment-actions-${row.id}`}
            items={[
              {
                key: 'view',
                label: "Ko'rish",
                icon: <EyeIcon size={14} />,
                onClick: () => onView(row),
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
                tone: 'danger',
                icon: <DeleteIcon size={14} />,
                onClick: () => onDelete(row),
              },
              {
                key: 'act-sverka',
                label: 'Akt-sverka',
                icon: <EyeIcon size={14} />,
                onClick: () => onActSverka(row),
              },
            ]}
          />
        ),
      },
    ],
    [onActSverka, onDelete, onEdit, onView],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row: AdvancePayment) => String(row.id)}
      isLoading={isLoading}
      onRowClick={onView}
      emptyLabel="To'langan avanslar yo'q"
      usePagination
      pageSize={12}
      showCodeColumn={false}
    />
  );
}
