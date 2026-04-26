import {
  DeleteIcon,
  EditIcon,
  InfoListTable,
  ThreeDotsDropdown,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { CashFlowItem } from '../types/cash-flow.types';
import { formatAmount, formatDateTime } from '../utils/cash-flow.utils';

type Props = {
  rows: CashFlowItem[];
  isLoading: boolean;
  onRowOpen: (row: CashFlowItem) => void;
  onEdit?: (id: number) => void;
  onDelete?: (row: CashFlowItem) => void;
  showActions?: boolean;
};

export function CashFlowTable({
  rows,
  isLoading,
  onRowOpen,
  onEdit,
  onDelete,
  showActions = true,
}: Props) {
  const columns = useMemo<InfoListTableColumn<CashFlowItem>[]>(
    () => {
      const baseColumns: InfoListTableColumn<CashFlowItem>[] = [
        {
          key: 'documentDate',
          header: 'Sana',
          renderCell: (row) => (
            <Typography as="span" variant="label" tone="title">
              {formatDateTime(row.documentDate)}
            </Typography>
          ),
        },
        {
          key: 'totalIn',
          header: 'Kirim (UZS)',
          align: 'right',
          renderCell: (row) => (
            <Typography as="span" variant="label" tone="title">
              {formatAmount(row.totalInUzs)}
            </Typography>
          ),
        },
        {
          key: 'totalOut',
          header: 'Chiqim (UZS)',
          align: 'right',
          renderCell: (row) => (
            <Typography as="span" variant="label" tone="title">
              {formatAmount(row.totalOutUzs)}
            </Typography>
          ),
        },
        {
          key: 'status',
          header: 'Holat',
          renderCell: (row) => (
            <Typography as="span" variant="label" tone="title">
              {row.status === 'cancelled' ? 'Bekor qilingan' : 'Tasdiqlangan'}
            </Typography>
          ),
        },
      ];

      if (!showActions || !onEdit || !onDelete) return baseColumns;

      return [
        ...baseColumns,
        {
          key: 'actions',
          header: 'Amallar',
          align: 'right',
          renderCell: (row) => (
            <div onClick={(event) => event.stopPropagation()}>
              <ThreeDotsDropdown
                triggerAriaLabel={`cash-flow-actions-${row.id}`}
                triggerClassName="h-8 w-8 rounded-md"
                items={[
                  {
                    key: 'edit',
                    label: 'Tahrirlash',
                    icon: (
                      <span style={{ color: 'var(--color-cyan-accent)' }}>
                        <EditIcon size={14} />
                      </span>
                    ),
                    onClick: () => onEdit(row.id),
                  },
                  {
                    key: 'delete',
                    label: "O'chirish",
                    tone: 'danger',
                    icon: (
                      <span style={{ color: 'var(--color-red)' }}>
                        <DeleteIcon size={14} />
                      </span>
                    ),
                    onClick: () => onDelete(row),
                  },
                ]}
              />
            </div>
          ),
        },
      ];
    },
    [onDelete, onEdit, showActions],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      isLoading={isLoading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel="Ma'lumot topilmadi"
      onRowClick={onRowOpen}
      showCodeColumn={false}
    />
  );
}
