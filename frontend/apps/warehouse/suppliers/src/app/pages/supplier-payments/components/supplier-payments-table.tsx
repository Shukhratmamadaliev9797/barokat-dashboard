import { useMemo } from 'react';
import {
  DeleteIcon,
  EditIcon,
  EyeIcon,
  InfoListTable,
  ThreeDotsDropdown,
  Typography,
  UsersIcon,
} from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import type {
  SupplierPaymentListItem,
} from '../../suppliers/services/suppliers.api';
import type { SupplierPaymentsTextKeyPrefix } from '../types';
import {
  formatSupplierPaymentAmount,
  formatSupplierPaymentDate,
  supplierPaymentTypeLabel,
} from '../utils';

type Props = {
  textKeyPrefix: SupplierPaymentsTextKeyPrefix;
  rows: SupplierPaymentListItem[];
  isLoading: boolean;
  onOpen: (row: SupplierPaymentListItem) => void;
  onOpenSupplier: (row: SupplierPaymentListItem) => void;
  onOpenActSverka: (row: SupplierPaymentListItem) => void;
  onEdit: (row: SupplierPaymentListItem) => void;
  onDelete: (row: SupplierPaymentListItem) => void;
};

export function SupplierPaymentsTable({
  textKeyPrefix,
  rows,
  isLoading,
  onOpen,
  onOpenSupplier,
  onOpenActSverka,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation();

  const columns = useMemo(
    () => [
      {
        key: 'transactionDate',
        header: 'Sana',
        renderCell: (row: SupplierPaymentListItem) => (
          <Typography as="span" variant="label" tone="title">
            {formatSupplierPaymentDate(row.transactionDate)}
          </Typography>
        ),
      },
      {
        key: 'documentNumber',
        header: 'Hujjat raqami',
        renderCell: (row: SupplierPaymentListItem) => (
          <Typography as="span" variant="label" tone="title">
            {row.documentNumber || row.id}
          </Typography>
        ),
      },
      {
        key: 'supplierName',
        header: "Ta'minotchi",
        renderCell: (row: SupplierPaymentListItem) => (
          <Typography as="span" variant="label" tone="title">
            {row.supplierName || t(`${textKeyPrefix}.table.unknownSupplier`)}
          </Typography>
        ),
      },
      {
        key: 'paymentMethod',
        header: "To'lov turi",
        renderCell: (row: SupplierPaymentListItem) => (
          <Typography as="span" variant="label" tone="title">
            {supplierPaymentTypeLabel(row)}
          </Typography>
        ),
      },
      {
        key: 'amount',
        header: "To'langan summa",
        renderCell: (row: SupplierPaymentListItem) => (
          <Typography as="span" variant="label" tone="title">
            {formatSupplierPaymentAmount(row.amount, row.currency)}
          </Typography>
        ),
      },
      {
        key: 'actions',
        header: 'Amallar',
        align: 'center' as const,
        renderCell: (row: SupplierPaymentListItem) => (
          <div
            className="flex justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <ThreeDotsDropdown
              triggerAriaLabel={`supplier-payment-actions-${row.id}`}
              triggerClassName="h-8 w-8 rounded-md"
              items={[
                {
                  key: 'supplier',
                  label: "Ta'minotchi",
                  icon: <UsersIcon size={14} className="text-[var(--color-green)]" />,
                  onClick: () => onOpenSupplier(row),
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
                  tone: 'danger' as const,
                  onClick: () => onDelete(row),
                },
              ]}
            />
          </div>
        ),
      },
    ],
    [onDelete, onEdit, onOpenActSverka, onOpenSupplier, t, textKeyPrefix],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row: SupplierPaymentListItem) => row.id}
      onRowClick={onOpen}
      isLoading={isLoading}
      loadingLabel={t(`${textKeyPrefix}.table.loading`)}
      emptyLabel={t(`${textKeyPrefix}.table.empty`)}
      showCodeColumn={false}
    />
  );
}
