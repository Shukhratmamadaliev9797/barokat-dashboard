import { Button, ModalLayout, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { BranchItem } from '../../../../services/branches.api';
import type { BranchWorkerUser } from '../../../../services/branch-workers.api';
import { formatDate } from '../utils';

export function BranchesWorkersDetailsModal({
  detailsRow,
  branches,
  selectedBranchId,
  onClose,
  onOpenBranch,
  onEdit,
  onTerminate,
  onDelete,
}: {
  detailsRow: BranchWorkerUser | null;
  branches: BranchItem[];
  selectedBranchId: number;
  onClose: () => void;
  onOpenBranch: (branchId: number) => void;
  onEdit: (row: BranchWorkerUser) => void;
  onTerminate: (row: BranchWorkerUser) => void;
  onDelete: (row: BranchWorkerUser) => void;
}) {
  const selectedBranch = branches.find((item) => item.id === selectedBranchId) ?? null;

  return (
    <ModalLayout isOpen={detailsRow !== null} onClose={onClose} title="Hodim tafsilotlari" widthClassName="max-w-xl">
      {detailsRow ? (
        <div className="space-y-3">
          <SectionContainer label="Fillial" containerClassName="p-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <InfoField label="Fillial" value={selectedBranch?.name || '-'} />
              <InfoField label="Fillial address" value={formatBranchAddress(selectedBranch)} />
            </div>
          </SectionContainer>

          <SectionContainer label="Hodim" containerClassName="p-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <InfoField label="Ism familiya" value={[detailsRow.name, detailsRow.surname].filter(Boolean).join(' ').trim() || '-'} />
              <InfoField label="Telefon" value={detailsRow.phoneNumber || '-'} />
              <InfoField label="Login" value={detailsRow.username || '-'} />
              <InfoField label="Rol" value={detailsRow.role?.name || '-'} />
              <InfoField label="Yaratilgan sana" value={formatDate(detailsRow.createdAt)} />
            </div>
          </SectionContainer>

          <div className="flex items-center justify-end gap-2">
            <Button
              label="Fillial"
              tone="neutralMono"
              size="sm"
              icon={branchIcon}
              onClick={() => {
                if (selectedBranchId > 0) onOpenBranch(selectedBranchId);
              }}
            />
            <Button label="Tahrirlash" tone="neutralMono" size="sm" icon={editIcon} onClick={() => onEdit(detailsRow)} />
            <Button label="Ishdan bo'shatish" tone="neutralMono" size="sm" icon={terminateIcon} onClick={() => onTerminate(detailsRow)} />
            <Button label="O'chirish" tone="neutralMono" size="sm" icon={deleteIcon} onClick={() => onDelete(detailsRow)} />
          </div>
        </div>
      ) : null}
    </ModalLayout>
  );
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border p-3">
      <Typography variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography variant="label" tone="title">
        {value}
      </Typography>
    </div>
  );
}

function formatBranchAddress(branch: BranchItem | null): string {
  if (!branch) return '-';
  const parts = [
    branch.addressLine1,
    branch.city ?? '',
    branch.region ?? '',
    branch.postalCode ?? '',
  ]
    .map((item) => String(item ?? '').trim())
    .filter(Boolean);
  return parts.length ? parts.join(', ') : '-';
}

const branchIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true" style={{ color: 'var(--color-blue-primary)' }}>
    <path d="M3 21h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 21V7l7-4 7 4v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 9h6M9 13h6M10 21v-4h4v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const editIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true" style={{ color: 'var(--color-cyan-accent)' }}>
    <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m16.5 3.5 4 4L7 21H3v-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const terminateIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true" style={{ color: 'var(--color-orange, #f59e0b)' }}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
    <path d="M8 8l8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const deleteIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true" style={{ color: 'var(--color-danger, #ef4444)' }}>
    <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 6V4h8v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
