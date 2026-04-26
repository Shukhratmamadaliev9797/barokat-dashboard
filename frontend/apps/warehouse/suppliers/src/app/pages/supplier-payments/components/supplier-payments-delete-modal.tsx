import { ArchiveConfirmModal } from '@frontend-nx2/ui';
import type { SupplierPaymentListItem } from '../../suppliers/services/suppliers.api';

type Props = {
  target: SupplierPaymentListItem | null;
  deleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function SupplierPaymentsDeleteModal({
  target,
  deleting,
  onClose,
  onConfirm,
}: Props) {
  return (
    <ArchiveConfirmModal
      isOpen={target !== null}
      isLoading={deleting}
      status="danger"
      title="Ta'minotchi to'lovini o'chirish"
      message="To'lov hard delete qilinadi va ta'minotchi akt-sverkasidan ham olib tashlanadi."
      cancelLabel="Bekor qilish"
      confirmLabel="O'chirish"
      loadingLabel="O'chirilmoqda..."
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}
