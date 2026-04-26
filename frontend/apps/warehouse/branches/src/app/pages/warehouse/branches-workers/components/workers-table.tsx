import { InfoListTable, ThreeDotsDropdown, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { BranchWorkerUser } from '../../../../services/branch-workers.api';
import { formatDate } from '../utils';

export function BranchesWorkersTable({
  rows,
  loading,
  selectedBranchId,
  onRowClick,
  onOpenBranch,
  onEdit,
  onTerminate,
  onDelete,
}: {
  rows: BranchWorkerUser[];
  loading: boolean;
  selectedBranchId: number;
  onRowClick: (row: BranchWorkerUser) => void;
  onOpenBranch: (branchId: number) => void;
  onEdit: (row: BranchWorkerUser) => void;
  onTerminate: (row: BranchWorkerUser) => void;
  onDelete: (row: BranchWorkerUser) => void;
}) {
  const columns: InfoListTableColumn<BranchWorkerUser>[] = [
    {
      key: 'date',
      header: 'Sana',
      renderCell: (row: BranchWorkerUser) => (
        <Typography as="span" variant="label" tone="title">
          {formatDate(row.createdAt)}
        </Typography>
      ),
    },
    {
      key: 'name',
      header: 'Hodim',
      renderCell: (row: BranchWorkerUser) => (
        <Typography as="span" variant="label" tone="title">
          {[row.name, row.surname].filter(Boolean).join(' ').trim() || row.username || '-'}
        </Typography>
      ),
    },
    {
      key: 'username',
      header: 'Login',
      renderCell: (row: BranchWorkerUser) => (
        <Typography as="span" variant="label" tone="title">
          {row.username || '-'}
        </Typography>
      ),
    },
    {
      key: 'role',
      header: 'Rol',
      renderCell: (row: BranchWorkerUser) => (
        <Typography as="span" variant="label" tone="title">
          {row.role?.name || '-'}
        </Typography>
      ),
    },
    {
      key: 'phone',
      header: 'Telefon',
      renderCell: (row: BranchWorkerUser) => (
        <Typography as="span" variant="label" tone="title">
          {row.phoneNumber || '-'}
        </Typography>
      ),
    },
    {
      key: 'actions',
      header: 'Amallar',
      renderCell: (row: BranchWorkerUser) => (
        <div className="flex justify-center" onClick={(event) => event.stopPropagation()}>
          <ThreeDotsDropdown
            triggerAriaLabel={`branch-worker-actions-${row.id}`}
            triggerClassName="h-8 w-8 rounded-md"
            items={[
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
                onClick: () => {
                  if (selectedBranchId > 0) onOpenBranch(selectedBranchId);
                },
              },
              {
                key: 'edit',
                label: 'Tahrirlash',
                icon: (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-cyan-accent)' }}>
                    <path d="M12 20h9" />
                    <path d="m16.5 3.5 4 4L7 21H3v-4z" />
                  </svg>
                ),
                onClick: () => onEdit(row),
              },
              {
                key: 'terminate',
                label: "Ishdan bo'shatish",
                tone: 'danger',
                icon: (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-orange, #f59e0b)' }}>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 8l8 8" />
                  </svg>
                ),
                onClick: () => onTerminate(row),
              },
              {
                key: 'delete',
                label: "O'chirish",
                tone: 'danger',
                icon: (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-danger, #ef4444)' }}>
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                  </svg>
                ),
                onClick: () => onDelete(row),
              },
            ]}
          />
        </div>
      ),
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row: BranchWorkerUser) => row.id}
      onRowClick={onRowClick}
      isLoading={loading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel="Fillial hodimlari topilmadi"
    />
  );
}
