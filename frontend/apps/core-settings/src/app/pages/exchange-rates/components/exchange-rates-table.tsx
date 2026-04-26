import { useMemo, useState } from 'react';
import {
  ArchiveConfirmModal,
  DeleteIcon,
  EditIcon,
  InfoListTable,
  ThreeDotsDropdown,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { ExchangeRateItem } from '../../../services/exchange-rates.api';
import { formatRate, formatRateDate } from '../utils';

type ExchangeRatesTableProps = {
  rows: ExchangeRateItem[];
  loading: boolean;
  onEdit: (row: ExchangeRateItem) => void;
  onDelete: (id: number) => Promise<void>;
};

export function ExchangeRatesTable({
  rows,
  loading,
  onEdit,
  onDelete,
}: ExchangeRatesTableProps) {
  const [deleteTarget, setDeleteTarget] = useState<ExchangeRateItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setDeleteTarget(null);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await onDelete(deleteTarget.id);
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const columns = useMemo<InfoListTableColumn<ExchangeRateItem>[]>(
    () => [
      {
        key: 'effectiveAt',
        header: 'Sana',
        width: '220px',
        renderCell: (row: ExchangeRateItem) => (
          <Typography as="span" variant="label" tone="title">
            {formatRateDate(row.effectiveAt)}
          </Typography>
        ),
      },
      {
        key: 'rate',
        header: 'Kurs',
        width: '220px',
        renderCell: (row: ExchangeRateItem) => (
          <Typography as="span" variant="label" tone="title">
            {formatRate(row.rate)}
          </Typography>
        ),
      },
      {
        key: 'changedByUserId',
        header: 'Foydalanuvchi',
        width: '220px',
        renderCell: (row: ExchangeRateItem) => (
          <Typography as="span" variant="label" tone="title">
            {String(row.changedByUserId ?? '').trim() || '-'}
          </Typography>
        ),
      },
      {
        key: 'actions',
        header: 'Amallar',
        width: '84px',
        align: 'center',
        renderCell: (row: ExchangeRateItem) => (
          <ThreeDotsDropdown
            triggerAriaLabel={`exchange-rate-actions-${row.id}`}
            items={[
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
                onClick: () => {
                  setDeleteTarget(row);
                },
              },
            ]}
          />
        ),
      },
    ],
    [onEdit],
  );

  return (
    <>
      <InfoListTable
        columns={columns}
        rows={rows}
        rowKey={(row: ExchangeRateItem) => row.id}
        isLoading={loading}
        loadingLabel="Yuklanmoqda..."
        emptyLabel="Ro'yxat bo'sh."
        usePagination
        pageSize={12}
        showOrderColumn={false}
      />

      <ArchiveConfirmModal
        isOpen={deleteTarget !== null}
        isLoading={isDeleting}
        title="Kursni o'chirish"
        message={
          deleteTarget
            ? `${formatRateDate(deleteTarget.effectiveAt)} sanasidagi kursni o'chirmoqchimisiz?`
            : "Kursni o'chirmoqchimisiz?"
        }
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />
    </>
  );
}
