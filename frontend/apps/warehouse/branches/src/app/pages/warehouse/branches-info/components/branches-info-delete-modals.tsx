import { ArchiveConfirmModal, InfoModal, Typography } from '@frontend-nx2/ui';
import type { BranchHardDeleteCheckResponse, BranchItem } from '../../../../services/branches.api';

type Props = {
  deleteTarget: BranchItem | null;
  deleteCheck: BranchHardDeleteCheckResponse | null;
  showDeleteBlockedModal: boolean;
  isDeleting: boolean;
  isDeleteCheckLoading: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onCloseBlocked: () => void;
};

export function BranchesInfoDeleteModals({
  deleteTarget,
  deleteCheck,
  showDeleteBlockedModal,
  isDeleting,
  isDeleteCheckLoading,
  onClose,
  onConfirm,
  onCloseBlocked,
}: Props) {
  return (
    <>
      <ArchiveConfirmModal
        isOpen={deleteTarget !== null && !showDeleteBlockedModal}
        isLoading={isDeleting}
        confirmDisabled={isDeleteCheckLoading || !deleteCheck || !deleteCheck.canDelete}
        title="Fillialni o'chirish"
        message={
          deleteTarget
            ? `"${deleteTarget.name}" fillialini o'chirmoqchimisiz?`
            : "Fillialni o'chirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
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
        <div
          className="rounded-lg border p-2"
          style={{
            borderColor: 'var(--color-slate-border)',
            backgroundColor: 'var(--color-panel)',
          }}
        >
          <Typography as="p" variant="caption" tone="muted">
            Bu amal qaytarilmaydi va fillial to&apos;liq hard delete qilinadi.
          </Typography>
        </div>
      </ArchiveConfirmModal>

      <InfoModal
        isOpen={deleteTarget !== null && showDeleteBlockedModal}
        onClose={onCloseBlocked}
        title="O'chirib bo'lmaydi"
        status="danger"
        widthClassName="max-w-md"
        message={
          deleteTarget
            ? `"${deleteTarget.name}" fillialida bog'langan ma'lumotlar bor.`
            : "Fillialda bog'langan ma'lumotlar bor."
        }
        buttonLabel="Tushunarli"
        onButtonClick={onCloseBlocked}
      >
        <div className="space-y-1">
          {(deleteCheck?.reasons ?? []).map((reason, index) => (
            <Typography key={`${reason}-${index}`} as="p" variant="caption" tone="muted">
              - {reason}
            </Typography>
          ))}
        </div>
      </InfoModal>
    </>
  );
}
