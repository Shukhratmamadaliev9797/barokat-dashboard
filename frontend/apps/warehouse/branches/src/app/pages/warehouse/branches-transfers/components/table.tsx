import { InfoListTable, ThreeDotsDropdown, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import { formatDate } from '../../branches-orders/data';
import type { TransferRow, TransferTab } from '../types';
import { formatCurrency } from '../utils';

type BranchesTransfersTableProps = {
  rows: TransferRow[];
  loading: boolean;
  activeTab: TransferTab;
  pendingIds: Set<number>;
  onEdit: (row: TransferRow) => void;
  onCancel: (row: TransferRow) => void;
  onArchive: (row: TransferRow) => void;
  onRowClick: (row: TransferRow) => void;
};

export function BranchesTransfersTable({
  rows,
  loading,
  activeTab,
  pendingIds,
  onEdit,
  onCancel,
  onArchive,
  onRowClick,
}: BranchesTransfersTableProps) {
  const columns: InfoListTableColumn<TransferRow>[] = [
    {
      key: 'date',
      header: 'Sana',
      renderCell: (row: TransferRow) => (
        <Typography as="span" variant="label" tone="title">
          {formatDate(row.createdAt)}
        </Typography>
      ),
    },
    {
      key: 'customer',
      header: 'Haridor',
      renderCell: (row: TransferRow) => (
        <Typography as="span" variant="label" tone="title">
          {row.customer}
        </Typography>
      ),
    },
    {
      key: 'productTypesCount',
      header: 'Mahsulot turi',
      renderCell: (row: TransferRow) => (
        <Typography as="span" variant="label" tone="title">
          {row.productTypesCount}
        </Typography>
      ),
    },
    {
      key: 'totalQuantity',
      header: 'Umumiy mahsulot miqdori',
      renderCell: (row: TransferRow) => (
        <Typography as="span" variant="label" tone="title">
          {row.totalQuantity}
        </Typography>
      ),
    },
    {
      key: 'totalAmount',
      header: 'Umumiy narx',
      renderCell: (row: TransferRow) => (
        <Typography as="span" variant="label" tone="title">
          {formatCurrency(row.totalAmount)}
        </Typography>
      ),
    },
  ];

  if (activeTab !== 'bekor-qilingan') {
    columns.push({
      key: 'actions',
      header: 'Amallar',
      width: '92px',
      renderCell: (row: TransferRow) => {
        const isPending = pendingIds.has(row.transferId);
        const items = isPending
          ? [{ key: 'loading', label: 'Bajarilmoqda...', onClick: () => {} }]
          : activeTab === 'otkazma-qilingan'
            ? [
                {
                  key: 'edit',
                  label: 'Tahrirlash',
                  icon: actionIcon('edit'),
                  onClick: () => onEdit(row),
                },
                {
                  key: 'cancel',
                  label: 'Bekor qilish',
                  tone: 'danger' as const,
                  icon: actionIcon('cancel'),
                  onClick: () => onCancel(row),
                },
              ]
            : [
                {
                  key: 'archive',
                  label: 'Arxivlash',
                  tone: 'danger' as const,
                  icon: actionIcon('archive'),
                  onClick: () => onArchive(row),
                },
              ];

        return (
          <ThreeDotsDropdown
            triggerAriaLabel="branch-transfer-row-actions"
            triggerClassName="h-8 w-8 rounded-md"
            items={items}
          />
        );
      },
    });
  }

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row: TransferRow) => row.transferId}
      onRowClick={onRowClick}
      isLoading={loading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel="Tanlangan filter bo'yicha o'tkazmalar topilmadi."
      usePagination
      pageSize={12}
    />
  );
}

function actionIcon(type: 'cancel' | 'archive' | 'edit') {
  if (type === 'edit') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
        <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m16.5 3.5 4 4L8 20l-4 1 1-4 11.5-13.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === 'cancel') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
        <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M3 7h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 7h14v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
