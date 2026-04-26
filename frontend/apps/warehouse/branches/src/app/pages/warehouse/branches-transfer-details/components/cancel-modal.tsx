import { ArchiveConfirmModal } from '@frontend-nx2/ui';

type BranchesTransferDetailsCancelModalProps = {
  isOpen: boolean;
  isLoading: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
};

export function BranchesTransferDetailsCancelModal({
  isOpen,
  isLoading,
  onClose,
  onConfirm,
}: BranchesTransferDetailsCancelModalProps) {
  return (
    <ArchiveConfirmModal
      isOpen={isOpen}
      isLoading={isLoading}
      title="O'tkazmani bekor qilish"
      message="Ushbu o'tkazmani bekor qilmoqchimisiz?"
      confirmLabel="Bekor qilish"
      loadingLabel="Bekor qilinmoqda..."
      onClose={() => {
        if (isLoading) return;
        onClose();
      }}
      onConfirm={onConfirm}
    />
  );
}
