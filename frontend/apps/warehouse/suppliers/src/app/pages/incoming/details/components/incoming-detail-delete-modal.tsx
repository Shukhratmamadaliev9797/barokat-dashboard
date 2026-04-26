import { ArchiveConfirmModal } from '@frontend-nx2/ui';

type IncomingDetailDeleteModalProps = {
  isOpen: boolean;
  isLoading: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function IncomingDetailDeleteModal({
  isOpen,
  isLoading,
  onClose,
  onConfirm,
}: IncomingDetailDeleteModalProps) {
  return (
    <ArchiveConfirmModal
      isOpen={isOpen}
      isLoading={isLoading}
      status="danger"
      title="Kirimni o'chirish"
      message="Ushbu kirimni o'chirmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi."
      confirmLabel="O'chirish"
      loadingLabel="O'chirilmoqda..."
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}

