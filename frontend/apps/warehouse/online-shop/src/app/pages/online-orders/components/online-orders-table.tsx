import {
  InfoListTable,
  ThreeDotsDropdown,
  type InfoListTableColumn,
  Typography,
} from '@frontend-nx2/ui';
import { useMemo, type CSSProperties } from 'react';
import type { OnlineOrderRow } from '../types/online-orders.types';
import { formatDate, formatMoney } from '../utils/online-orders.utils';

type Props = {
  rows: OnlineOrderRow[];
  panelStrongStyle: CSSProperties;
  onOpen: (id: number) => void;
  onCancel: (row: OnlineOrderRow) => void;
  onArchive: (row: OnlineOrderRow) => void;
  actionMode?: 'none' | 'cancel' | 'archive';
};

export function OnlineOrdersTable({
  rows,
  panelStrongStyle: _panelStrongStyle,
  onOpen,
  onCancel,
  onArchive,
  actionMode = 'cancel',
}: Props) {
  const rowIndexMap = useMemo(
    () => new Map(rows.map((row, index) => [row.id, index + 1])),
    [rows],
  );
  const columns = useMemo<InfoListTableColumn<OnlineOrderRow>[]>(
    () => [
      {
        key: 'index',
        header: 'Tartib raqam',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {rowIndexMap.get(row.id) ?? '-'}
          </Typography>
        ),
      },
      {
        key: 'date',
        header: 'Sana',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {formatDate(row.createdAt)}
          </Typography>
        ),
      },
      {
        key: 'document-id',
        header: 'Document ID',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.documentNumber || String(row.id)}
          </Typography>
        ),
      },
      {
        key: 'customer',
        header: 'Haridor',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.customer}
          </Typography>
        ),
      },
      {
        key: 'phone',
        header: 'Telefon raqam',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.phone || '-'}
          </Typography>
        ),
      },
      {
        key: 'address',
        header: 'Yetkazib berish turi',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.deliveryType === 'pickup' ? 'Olib ketish' : 'Uyga yetkazish'}
          </Typography>
        ),
      },
      {
        key: 'items-count',
        header: 'Mahsulotlar soni',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {Array.isArray(row.items) ? row.items.length : 0}
          </Typography>
        ),
      },
      {
        key: 'sum',
        header: 'Summasi',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {formatMoney(row.totalAmount)} UZS
          </Typography>
        ),
      },
      ...(actionMode !== 'none'
        ? [
            {
              key: 'actions',
              header: 'Amallar',
              renderCell: (row: OnlineOrderRow) => (
                <div
                  className="flex justify-center"
                  onClick={(event) => event.stopPropagation()}
                >
                  <ThreeDotsDropdown
                    triggerAriaLabel={`online-order-actions-${row.id}`}
                    triggerClassName="h-8 w-8 rounded-md"
                    items={
                      actionMode === 'archive'
                        ? [
                            {
                              key: 'archive',
                              label: 'Arxivlash',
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
                                  <path d="M3 7h18" />
                                  <path d="M5 7h14v12H5z" />
                                  <path d="M10 12h4" />
                                </svg>
                              ),
                              onClick: () => onArchive(row),
                            },
                          ]
                        : [
                            {
                              key: 'cancel',
                              label: 'Bekor qilish',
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
                                  <circle cx="12" cy="12" r="9" />
                                  <path d="m15 9-6 6" />
                                  <path d="m9 9 6 6" />
                                </svg>
                              ),
                              onClick: () => onCancel(row),
                            },
                          ]
                    }
                  />
                </div>
              ),
            } satisfies InfoListTableColumn<OnlineOrderRow>,
          ]
        : []),
    ],
    [actionMode, onArchive, onCancel, rowIndexMap],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      emptyLabel="Tanlangan filter bo'yicha buyurtmalar topilmadi."
      onRowClick={(row) => onOpen(row.id)}
      usePagination
      pageSize={12}
    />
  );
}
