import { ArchiveConfirmModal } from '@frontend-nx2/ui';
import type { TransferConfirmAction } from '../types';

type BranchesTransfersConfirmModalProps = {
  confirmAction: TransferConfirmAction | null;
  pendingIds: Set<number>;
  onClose: () => void;
  onConfirm: () => Promise<void>;
};

export function BranchesTransfersConfirmModal({
  confirmAction,
  pendingIds,
  onClose,
  onConfirm,
}: BranchesTransfersConfirmModalProps) {
  return (
    <ArchiveConfirmModal
      isOpen={confirmAction !== null}
      isLoading={confirmAction ? pendingIds.has(confirmAction.row.transferId) : false}
      title={
        confirmAction?.type === 'cancel'
          ? "O'tkazmani bekor qilish"
          : "O'tkazmani arxivlash"
      }
      message={
        confirmAction?.type === 'cancel'
          ? "Ushbu o'tkazmani bekor qilmoqchimisiz?"
          : "Ushbu o'tkazmani arxivlamoqchimisiz?"
      }
      confirmLabel={confirmAction?.type === 'cancel' ? 'Bekor qilish' : 'Arxivlash'}
      loadingLabel={
        confirmAction?.type === 'cancel' ? 'Bekor qilinmoqda...' : 'Arxivlanmoqda...'
      }
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}
