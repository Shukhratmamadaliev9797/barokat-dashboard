import { ArchiveConfirmModal } from '@frontend-nx2/ui';

type Props = {
  deleteTargetId: number | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function SupplierReturnsDeleteModal({
  deleteTargetId,
  isDeleting,
  onClose,
  onConfirm,
}: Props) {
  return (
    <ArchiveConfirmModal
      isOpen={deleteTargetId !== null}
      isLoading={isDeleting}
      status="danger"
      title="Tovar qaytarishni o'chirish"
      message="Tasdiqlangan hujjat o'chirilsa mahsulot qoldig'i qayta tiklanadi va ta'minotchi aksverkasidagi yozuv ham ortga qaytadi."
      cancelLabel="Bekor qilish"
      confirmLabel="O'chirish"
      loadingLabel="O'chirilmoqda..."
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}
