import {
  InfoListTable,
  ThreeDotsDropdown,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { IncomingListItem } from '../types';
import { formatIncomingTotalPrice } from '../utils';

function formatIncomingQuantity(value: IncomingListItem['totalQuantity']): string {
  if (value == null || value === '') return '-';
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return String(value);
  if (Number.isInteger(numeric)) return String(Math.trunc(numeric));
  return numeric.toLocaleString('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  });
}

type IncomingTableProps = {
  rows: IncomingListItem[];
  isLoading: boolean;
  loadingLabel: string;
  emptyLabel: string;
  onRowOpen: (id: number) => void;
  onOpenSupplier: (id: number) => void;
  onOpenActSverka: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

export function IncomingTable({
  rows,
  isLoading,
  loadingLabel,
  emptyLabel,
  onRowOpen,
  onOpenSupplier,
  onOpenActSverka,
  onEdit,
  onDelete,
}: IncomingTableProps) {
  const columns: InfoListTableColumn<IncomingListItem>[] = [
    {
      key: 'createdAt',
      header: 'Sana',
      renderCell: (row) => new Date(row.createdAt).toLocaleString('en-GB'),
    },
    {
      key: 'documentNumber',
      header: 'Hujjat raqami',
      renderCell: (row) => row.documentNumber || row.id,
    },
    {
      key: 'supplierName',
      header: 'Yetkazib beruvchi',
      renderCell: (row) => row.supplierName ?? '-',
    },
    {
      key: 'lineCount',
      header: 'Mahsulotlar turi',
      align: 'center',
      renderCell: (row) => row.lineCount,
    },
    {
      key: 'totalQuantity',
      header: 'Mahsulotlar miqdori',
      align: 'center',
      renderCell: (row) => formatIncomingQuantity(row.totalQuantity),
    },
    {
      key: 'totalAmount',
      header: 'Umumiy narx',
      align: 'right',
      renderCell: (row) =>
        formatIncomingTotalPrice(row.totalAmount, row.purchaseCurrency),
    },
    {
      key: 'actions',
      header: 'Amallar',
      align: 'center',
      renderCell: (row) => (
        <div
          className="flex justify-center"
          onClick={(event) => event.stopPropagation()}
        >
          <ThreeDotsDropdown
            triggerAriaLabel={`incoming-actions-${row.id}`}
            triggerClassName="h-8 w-8 rounded-md"
            items={
              [
                {
                  key: 'supplier',
                  label: "Ta'minotchi",
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ color: 'var(--color-green)' }}
                    >
                      <path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="3" />
                      <path d="M22 20v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  ),
                  onClick: () => {
                    if (Number(row.supplierId ?? 0) > 0) {
                      onOpenSupplier(Number(row.supplierId));
                    }
                  },
                },
                {
                  key: 'act-sverka',
                  label: 'Akt-sverka',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ color: 'var(--color-primary)' }}
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ),
                  onClick: () => {
                    if (Number(row.supplierId ?? 0) > 0) {
                      onOpenActSverka(Number(row.supplierId));
                    }
                  },
                },
                {
                  key: 'edit',
                  label: 'Tahrirlash',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 20h9" />
                      <path d="m16.5 3.5 4 4L7 21H3v-4z" />
                    </svg>
                  ),
                  onClick: () => onEdit(row.id),
                },
                {
                  key: 'delete',
                  label: "O'chirish",
                  tone: 'danger' as const,
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="M19 6l-1 14H6L5 6" />
                    </svg>
                  ),
                  onClick: () => onDelete(row.id),
                },
              ].filter(Boolean) as Array<{
                key: string;
                label: string;
                onClick: () => void;
                icon?: any;
                tone?: 'default' | 'danger';
              }>
            }
          />
        </div>
      ),
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      isLoading={isLoading}
      loadingLabel={loadingLabel}
      emptyLabel={emptyLabel}
      onRowClick={(row) => onRowOpen(row.id)}
      cardClassName="incoming-documents-table"
      usePagination
      pageSize={12}
    />
  );
}
