import { ThreeDotsDropdown, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import { InfoListTable } from '@frontend-nx2/ui';
import type { BranchPaymentRow } from '../types';
import {
  formatAmount,
  formatDate,
  paymentMethodLabel,
} from '../utils';

type BranchesPaymentsTableProps = {
  rows: BranchPaymentRow[];
  isLoading: boolean;
  onRowClick: (row: BranchPaymentRow) => void;
  onOpenBranch: (row: BranchPaymentRow) => void;
  onOpenAktSverka: (row: BranchPaymentRow) => void;
  onEdit: (row: BranchPaymentRow) => void;
  onDelete: (row: BranchPaymentRow) => void;
};

export function BranchesPaymentsTable({
  rows,
  isLoading,
  onRowClick,
  onOpenBranch,
  onOpenAktSverka,
  onEdit,
  onDelete,
}: BranchesPaymentsTableProps) {
  const columns: InfoListTableColumn<BranchPaymentRow>[] = [
    {
      key: 'date',
      header: 'Sana',
      align: 'left',
      renderCell: (row: BranchPaymentRow) => (
        <Typography as="span" variant="label" tone="title">
          {formatDate(row.date)}
        </Typography>
      ),
    },
    {
      key: 'documentNumber',
      header: 'Hujjat raqami',
      align: 'left',
      renderCell: (row: BranchPaymentRow) => (
        <Typography as="span" variant="label" tone="title">
          {row.documentNumber || row.id}
        </Typography>
      ),
    },
    {
      key: 'branch',
      header: 'Fillial',
      renderCell: (row: BranchPaymentRow) => (
        <Typography as="span" variant="label" tone="title">
          {row.branchName || '-'}
        </Typography>
      ),
    },
    {
      key: 'method',
      header: "To'lov turi",
      align: 'left',
      renderCell: (row: BranchPaymentRow) => (
        <Typography as="span" variant="label" tone="title">
          {paymentMethodLabel(row.paymentMethod)}
        </Typography>
      ),
    },
    {
      key: 'amount',
      header: "To'langan summa",
      renderCell: (row: BranchPaymentRow) => (
        <Typography as="span" variant="label" tone="title">
          {formatAmount(row.amount)}
        </Typography>
      ),
    },
    {
      key: 'actions',
      header: 'Amallar',
      renderCell: (row: BranchPaymentRow) => {
        const items = [
          {
            key: 'branch',
            label: 'Fillial',
            icon: (
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-blue-primary)' }}>
                <path d="M3 21h18" />
                <path d="M5 21V7l7-4 7 4v14" />
                <path d="M9 9h6M9 13h6M10 21v-4h4v4" />
              </svg>
            ),
            onClick: () => onOpenBranch(row),
          },
          {
            key: 'akt-sverka',
            label: 'Akt-sverka',
            icon: (
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-cyan-accent)' }}>
                <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
              </svg>
            ),
            onClick: () => onOpenAktSverka(row),
          },
        ];

        if (row.status !== 'cancelled') {
          items.push(
            {
              key: 'edit',
              label: 'Tahrirlash',
              icon: (
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-cyan-accent)' }}>
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
              ),
              onClick: () => onEdit(row),
            },
          );
        }
        items.push({
          key: 'delete',
          label: "O'chirish",
          tone: 'danger',
          icon: (
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-red)' }}>
              <path d="M3 6h18" />
              <path d="M8 6V4h8v2" />
              <path d="M19 6l-1 14H6L5 6" />
              <path d="M10 11v6M14 11v6" />
            </svg>
          ),
          onClick: () => onDelete(row),
        });

        return (
          <div className="flex justify-center" onClick={(event) => event.stopPropagation()}>
            <ThreeDotsDropdown
              triggerAriaLabel={`branch-payment-actions-${row.id}`}
              triggerClassName="h-8 w-8 rounded-md"
              items={items}
            />
          </div>
        );
      },
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row: BranchPaymentRow) => row.id}
      onRowClick={onRowClick}
      isLoading={isLoading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel="To'lovlar topilmadi"
      showCodeColumn={false}
    />
  );
}
