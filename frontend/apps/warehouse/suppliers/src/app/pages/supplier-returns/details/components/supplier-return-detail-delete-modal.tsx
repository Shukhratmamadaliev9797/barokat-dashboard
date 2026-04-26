import { ArchiveConfirmModal } from '@frontend-nx2/ui';
import type { SupplierReturnDetailController } from '../types';

type Props = {
  controller: SupplierReturnDetailController;
};

export function SupplierReturnDetailDeleteModal({ controller }: Props) {
  return (
    <ArchiveConfirmModal
      isOpen={controller.showDeleteConfirm}
      isLoading={controller.deleting}
      status="danger"
      title="Tovar qaytarishni o'chirish"
      message="Tasdiqlangan hujjat o'chirilsa mahsulot qoldig'i qayta tiklanadi va ta'minotchi aksverkasidagi yozuv ham ortga qaytadi."
      cancelLabel="Bekor qilish"
      confirmLabel="O'chirish"
      loadingLabel="O'chirilmoqda..."
      onClose={() => {
        if (controller.deleting) return;
        controller.setShowDeleteConfirm(false);
      }}
      onConfirm={() => void controller.confirmDelete()}
    />
  );
}
