import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  InfoListTable,
  ThreeDotsDropdown,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { SaleDocumentListItem } from '../types/sales-history.types';
import {
  formatAmount,
  formatDateTime,
  formatQuantity,
  resolveCustomerName,
  resolveDisplayName,
} from '../utils/sales-history.utils';

type SalesHistoryTableProps = {
  rows: SaleDocumentListItem[];
  loading: boolean;
};

const returnActionIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="h-4 w-4"
    aria-hidden="true"
    style={{ color: 'var(--color-orange)' }}
  >
    <path
      d="M9 7L4 12L9 17M4 12H14C17.314 12 20 14.686 20 18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const checkActionIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="h-4 w-4"
    aria-hidden="true"
    style={{ color: 'var(--color-green-primary)' }}
  >
    <path
      d="M7 7h10M7 11h10M7 15h6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect
      x="4"
      y="3"
      width="16"
      height="18"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

export function SalesHistoryTable({ rows, loading }: SalesHistoryTableProps) {
  const navigate = useNavigate();

  const columns = useMemo<InfoListTableColumn<SaleDocumentListItem>[]>(
    () => [
      {
        key: 'date',
        header: 'Sana',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {formatDateTime(row.createdAt)}
          </Typography>
        ),
      },
      {
        key: 'seller',
        header: 'Sotuvchi',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {resolveDisplayName(row, [
              'sellerName',
              'sellerFullName',
              'seller',
              'createdByName',
            ])}
          </Typography>
        ),
      },
      {
        key: 'customer',
        header: 'Xaridor',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {resolveCustomerName(row)}
          </Typography>
        ),
      },
      {
        key: 'quantity',
        header: 'Miqdor',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {formatQuantity(Number(row.totalQuantity ?? row.lineCount ?? 0))}
          </Typography>
        ),
      },
      {
        key: 'total',
        header: 'Umumiy summa',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {formatAmount(row.grandTotal, row.currency)}
          </Typography>
        ),
      },
      {
        key: 'actions',
        header: 'Amallar',
        renderCell: (row) => (
          <ThreeDotsDropdown
            triggerAriaLabel="Savdo amallari"
            items={[
              {
                key: 'check',
                label: 'Chek',
                icon: checkActionIcon,
                onClick: () => navigate(`/pos/sales-history/${row.id}?openReceipt=1`),
              },
              {
                key: 'return',
                label: 'Qaytarish',
                icon: returnActionIcon,
                onClick: () => navigate(`/pos/sales-window?returnSaleId=${row.id}`),
              },
            ]}
          />
        ),
      },
    ],
    [navigate],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      isLoading={loading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel="Savdo topilmadi"
      onRowClick={(row) => navigate(`/pos/sales-history/${row.id}`)}
      usePagination
      pageSize={12}
    />
  );
}
