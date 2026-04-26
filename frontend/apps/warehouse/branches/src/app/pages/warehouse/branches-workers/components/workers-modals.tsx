import { ArchiveConfirmModal, InfoModal, Typography } from '@frontend-nx2/ui';
import type {
  BranchWorkerHardDeleteCheckResponse,
  BranchWorkerUser,
} from '../../../../services/branch-workers.api';

export function BranchesWorkersTerminateModal({
  terminateRow,
  terminating,
  onClose,
  onConfirm,
}: {
  terminateRow: BranchWorkerUser | null;
  terminating: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <ArchiveConfirmModal
      isOpen={terminateRow !== null}
      isLoading={terminating}
      title="Hodimni ishdan bo'shatish"
      message="Ushbu hodimni ishdan bo'shatmoqchimisiz?"
      confirmLabel="Ishdan bo'shatish"
      loadingLabel="Yangilanmoqda..."
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}

export function BranchesWorkersDeleteModal({
  archiveRow,
  archiving,
  isDeleteCheckLoading,
  deleteCheck,
  showDeleteBlockedModal,
  onClose,
  onConfirm,
}: {
  archiveRow: BranchWorkerUser | null;
  archiving: boolean;
  isDeleteCheckLoading: boolean;
  deleteCheck: BranchWorkerHardDeleteCheckResponse | null;
  showDeleteBlockedModal: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <ArchiveConfirmModal
      isOpen={archiveRow !== null && !showDeleteBlockedModal}
      isLoading={archiving}
      confirmDisabled={isDeleteCheckLoading || !deleteCheck || !deleteCheck.canDelete}
      title="Hodimni o'chirish"
      message="Ushbu hodimni o'chirmoqchimisiz?"
      confirmLabel="O'chirish"
      loadingLabel="O'chirilmoqda..."
      onClose={onClose}
      onConfirm={onConfirm}
    >
      {isDeleteCheckLoading ? (
        <Typography as="p" variant="caption" tone="muted">
          O'chirishdan oldin holat tekshirilmoqda...
        </Typography>
      ) : null}
    </ArchiveConfirmModal>
  );
}

export function BranchesWorkersDeleteBlockedModal({
  archiveRow,
  showDeleteBlockedModal,
  deleteCheck,
  onClose,
}: {
  archiveRow: BranchWorkerUser | null;
  showDeleteBlockedModal: boolean;
  deleteCheck: BranchWorkerHardDeleteCheckResponse | null;
  onClose: () => void;
}) {
  return (
    <InfoModal
      isOpen={archiveRow !== null && showDeleteBlockedModal}
      onClose={onClose}
      title="O'chirib bo'lmaydi"
      status="danger"
      widthClassName="max-w-md"
      message="Bog'langan ma'lumotlar borligi sababli hodimni o'chirib bo'lmaydi."
      buttonLabel="Tushunarli"
      onButtonClick={onClose}
    >
      <div className="space-y-1">
        {(deleteCheck?.reasons ?? []).map((reason, index) => (
          <Typography key={`${reason}-${index}`} as="p" variant="caption" tone="muted">
            - {reason}
          </Typography>
        ))}
      </div>
    </InfoModal>
  );
}
