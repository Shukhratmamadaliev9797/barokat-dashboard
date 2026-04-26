import { ArchiveConfirmModal } from '@frontend-nx2/ui';
import type { CashFlowItem } from '../types/cash-flow.types';

type Props = {
  target: CashFlowItem | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
};

export function CashFlowDeleteModal({ target, isDeleting, onClose, onConfirm }: Props) {
  return (
    <ArchiveConfirmModal
      isOpen={Boolean(target)}
      isLoading={isDeleting}
      status="danger"
      title="Hujjatni o'chirish"
      message={target ? `${target.documentNumber} hujjatini o'chirmoqchimisiz?` : ''}
      confirmLabel="O'chirish"
      loadingLabel="O'chirilmoqda..."
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}
