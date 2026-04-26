import {
  InfoListTable,
  ThreeDotsDropdown,
  type InfoListTableColumn,
  Typography,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { OnlineRefundRow } from '../types/online-refunds.types';
import {
  formatRefundDate,
  formatRefundMoney,
  refundStatusLabel,
} from '../utils/online-refunds.utils';
import type { RefundStatus } from '../types/online-refunds.types';

export function OnlineRefundsTable({
  rows,
  loadingId,
  onStatusChange,
  onRowClick,
}: {
  rows: OnlineRefundRow[];
  loadingId: number | null;
  onStatusChange: (row: OnlineRefundRow, status: RefundStatus) => void;
  onRowClick: (row: OnlineRefundRow) => void;
}) {
  const columns = useMemo<InfoListTableColumn<OnlineRefundRow>[]>(
    () => [
      {
        key: 'order',
        header: 'Buyurtma',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.orderNumber}
          </Typography>
        ),
      },
      {
        key: 'customerName',
        header: 'Ism',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.customerName}
          </Typography>
        ),
      },
      {
        key: 'phone',
        header: 'Telefon',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.phone}
          </Typography>
        ),
      },
      {
        key: 'amount',
        header: 'Summa',
        renderCell: (row) => (
            <Typography as="span" variant="label" tone="title">
              {formatRefundMoney(row.refundAmount)} so&apos;m
            </Typography>
          ),
      },
      {
        key: 'reason',
        header: 'Sabab',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.reason || '-'}
          </Typography>
        ),
      },
      {
        key: 'createdAt',
        header: "So'rov sanasi",
        renderCell: (row) => (
            <Typography as="span" variant="label" tone="title">
              {formatRefundDate(row.createdAt)}
            </Typography>
          ),
      },
      {
        key: 'action',
        header: 'Amallar',
        renderCell: (row) => {
          const disabled = loadingId === row.refundId;
          const nextActions: Array<{
            key: string;
            label: string;
            tone?: 'danger';
            status: RefundStatus;
          }> =
            row.refundStatus === 'requested'
              ? [
                  { key: 'approve', label: 'Tasdiqlash', status: 'approved' },
                  { key: 'cancel', label: 'Bekor qilish', tone: 'danger', status: 'cancelled' },
                ]
              : row.refundStatus === 'approved'
                ? [
                    {
                      key: 'receive',
                      label: "Mahsulot qaytarib olindi",
                      status: 'received',
                    },
                  ]
                : row.refundStatus === 'received'
                  ? [
                      { key: 'paid', label: "To'landi", status: 'paid' },
                    ]
                  : [];

          return (
            <div
              className="flex justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <ThreeDotsDropdown
                triggerAriaLabel={`online-refund-actions-${row.refundId}`}
                triggerClassName="h-8 w-8 rounded-md"
                items={
                  nextActions.length > 0
                    ? nextActions.map((action) => ({
                        key: action.key,
                        label: disabled ? 'Jarayon...' : action.label,
                        tone: action.tone,
                        onClick: () => onStatusChange(row, action.status),
                      }))
                    : [
                        {
                          key: 'done',
                          label: refundStatusLabel(row.refundStatus),
                          onClick: () => undefined,
                        },
                      ]
                }
              />
            </div>
          );
        },
      },
    ],
    [loadingId, onStatusChange],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.refundId}
      emptyLabel="Qaytarish so'rovlari topilmadi"
      onRowClick={onRowClick}
      usePagination
      pageSize={12}
    />
  );
}
