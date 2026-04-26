import { ArchiveConfirmModal } from '@frontend-nx2/ui';
import type { SupplierDiscountListItem } from '../services';

type SupplierDiscountsDeleteModalProps = {
  target: SupplierDiscountListItem | null;
  deleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function SupplierDiscountsDeleteModal({
  target,
  deleting,
  onClose,
  onConfirm,
}: SupplierDiscountsDeleteModalProps) {
  return (
    <ArchiveConfirmModal
      isOpen={target !== null}
      isLoading={deleting}
      status="danger"
      title="Chegirmani o'chirish"
      message={
        target
          ? `${target.documentNumber} hujjatini hard delete qilmoqchimisiz?`
          : "Chegirmani o'chirishni tasdiqlang."
      }
      cancelLabel="Bekor qilish"
      confirmLabel="O'chirish"
      loadingLabel="O'chirilmoqda..."
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}
