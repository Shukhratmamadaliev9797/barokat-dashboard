import { ArchiveConfirmModal, InfoModal } from '@frontend-nx2/ui';
import type { CategoryRow } from '../types/categories.types';

type Props = {
  deleteTarget: CategoryRow | null;
  isDeleting: boolean;
  onCloseDelete: () => void;
  onConfirmDelete: () => void;
  deleteBlockedReason: string | null;
  onCloseBlocked: () => void;
};

export function CategoriesDeleteModals({
  deleteTarget,
  isDeleting,
  onCloseDelete,
  onConfirmDelete,
  deleteBlockedReason,
  onCloseBlocked,
}: Props) {
  return (
    <>
      <ArchiveConfirmModal
        isOpen={deleteTarget !== null}
        isLoading={isDeleting}
        title="Bo'limni o'chirish"
        status="danger"
        message={
          deleteTarget
            ? `"${deleteTarget.name}" bo'limini o'chirmoqchimisiz?`
            : "Bo'limni o'chirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={onCloseDelete}
        onConfirm={onConfirmDelete}
      />
      <InfoModal
        isOpen={deleteBlockedReason !== null}
        onClose={onCloseBlocked}
        title="O'chirib bo'lmaydi"
        status="warning"
        message={deleteBlockedReason ?? undefined}
        buttonLabel="Yopish"
      />
    </>
  );
}
