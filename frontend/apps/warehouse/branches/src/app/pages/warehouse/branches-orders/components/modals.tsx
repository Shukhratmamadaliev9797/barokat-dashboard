import { ArchiveConfirmModal } from '@frontend-nx2/ui';
import type { RequestOrderRow, StatusConfirmTarget } from '../types';

type BranchesOrdersModalsProps = {
  statusConfirmTarget: StatusConfirmTarget | null;
  archiveTarget: RequestOrderRow | null;
  pendingRequestIds: Set<number>;
  onCloseStatusModal: () => void;
  onConfirmStatusModal: () => Promise<void>;
  onCloseArchiveModal: () => void;
  onConfirmArchiveModal: () => Promise<void>;
};

export function BranchesOrdersModals({
  statusConfirmTarget,
  archiveTarget,
  pendingRequestIds,
  onCloseStatusModal,
  onConfirmStatusModal,
  onCloseArchiveModal,
  onConfirmArchiveModal,
}: BranchesOrdersModalsProps) {
  return (
    <>
      <ArchiveConfirmModal
        isOpen={statusConfirmTarget !== null}
        isLoading={
          statusConfirmTarget
            ? pendingRequestIds.has(statusConfirmTarget.row.requestId)
            : false
        }
        status={statusConfirmTarget?.status ?? 'info'}
        title={statusConfirmTarget?.title ?? 'Amalni tasdiqlash'}
        message={statusConfirmTarget?.message ?? ''}
        confirmLabel={statusConfirmTarget?.confirmLabel ?? 'Tasdiqlash'}
        loadingLabel={statusConfirmTarget?.loadingLabel ?? 'Bajarilmoqda...'}
        onClose={onCloseStatusModal}
        onConfirm={onConfirmStatusModal}
      />

      <ArchiveConfirmModal
        isOpen={archiveTarget !== null}
        isLoading={archiveTarget ? pendingRequestIds.has(archiveTarget.requestId) : false}
        title="So'rovni arxivlash"
        message="Ushbu so'rovni arxivlamoqchimisiz?"
        confirmLabel="Arxivlash"
        loadingLabel="Arxivlanmoqda..."
        onClose={onCloseArchiveModal}
        onConfirm={onConfirmArchiveModal}
      />
    </>
  );
}
