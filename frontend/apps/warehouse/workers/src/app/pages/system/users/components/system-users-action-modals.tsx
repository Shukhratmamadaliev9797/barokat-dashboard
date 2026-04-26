import { ArchiveConfirmModal, InfoModal, Typography } from '@frontend-nx2/ui';
import type { UserHardDeleteCheckResponse } from '../../services/system-access.api';

type SystemUsersActionModalsProps = {
  isTerminateModalOpen: boolean;
  isTerminating: boolean;
  onCloseTerminate: () => void;
  onConfirmTerminate: () => void;
  isDeleteConfirmOpen: boolean;
  isDeleting: boolean;
  isDeleteConfirmDisabled: boolean;
  isDeleteCheckLoading: boolean;
  deleteCheckLoadingText: string;
  onCloseDelete: () => void;
  onConfirmDelete: () => void;
  isDeleteBlockedOpen: boolean;
  deleteCheck: UserHardDeleteCheckResponse | null;
  onCloseDeleteBlocked: () => void;
};

export function SystemUsersActionModals({
  isTerminateModalOpen,
  isTerminating,
  onCloseTerminate,
  onConfirmTerminate,
  isDeleteConfirmOpen,
  isDeleting,
  isDeleteConfirmDisabled,
  isDeleteCheckLoading,
  deleteCheckLoadingText,
  onCloseDelete,
  onConfirmDelete,
  isDeleteBlockedOpen,
  deleteCheck,
  onCloseDeleteBlocked,
}: SystemUsersActionModalsProps) {
  return (
    <>
      <ArchiveConfirmModal
        isOpen={isTerminateModalOpen}
        isLoading={isTerminating}
        title="Hodimni ishdan bo'shatish"
        message="Ushbu hodimni ishdan bo'shatmoqchimisiz?"
        confirmLabel="Ishdan bo'shatish"
        loadingLabel="Yangilanmoqda..."
        onClose={onCloseTerminate}
        onConfirm={onConfirmTerminate}
      />

      <ArchiveConfirmModal
        isOpen={isDeleteConfirmOpen}
        isLoading={isDeleting}
        confirmDisabled={isDeleteConfirmDisabled}
        title="Hodimni o'chirish"
        message="Ushbu hodimni o'chirmoqchimisiz?"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={onCloseDelete}
        onConfirm={onConfirmDelete}
      >
        {isDeleteCheckLoading ? (
          <Typography as="p" variant="caption" tone="muted">
            {deleteCheckLoadingText}
          </Typography>
        ) : null}
      </ArchiveConfirmModal>

      <InfoModal
        isOpen={isDeleteBlockedOpen}
        onClose={onCloseDeleteBlocked}
        title="O'chirib bo'lmaydi"
        status="danger"
        widthClassName="max-w-md"
        message="Bog'langan ma'lumotlar borligi sababli hodimni o'chirib bo'lmaydi."
        buttonLabel="Tushunarli"
        onButtonClick={onCloseDeleteBlocked}
      >
        <div className="space-y-1">
          {(deleteCheck?.reasons ?? []).map((reason, index) => (
            <Typography
              key={`${reason}-${index}`}
              as="p"
              variant="caption"
              tone="muted"
            >
              {['-', reason].join(' ')}
            </Typography>
          ))}
        </div>
      </InfoModal>
    </>
  );
}
