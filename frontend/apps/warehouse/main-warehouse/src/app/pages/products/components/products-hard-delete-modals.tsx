import { Button, InfoModal, ModalLayout, Typography } from '@frontend-nx2/ui';

type Props = {
  isOpenDeleteConfirm: boolean;
  isHardDeleting: boolean;
  hardDeleteLabel: string;
  hardDeleteMessage: string;
  cancelLabel: string;
  loadingLabel: string;
  onCloseDeleteConfirm: () => void;
  onConfirmDelete: () => Promise<void>;
  blockedReasons: string[];
  shortBlockedReasons: string[];
  onCloseBlocked: () => void;
};

export function ProductsHardDeleteModals({
  isOpenDeleteConfirm,
  isHardDeleting,
  hardDeleteLabel,
  hardDeleteMessage,
  cancelLabel,
  loadingLabel,
  onCloseDeleteConfirm,
  onConfirmDelete,
  blockedReasons,
  shortBlockedReasons,
  onCloseBlocked,
}: Props) {
  return (
    <>
      <ModalLayout
        isOpen={isOpenDeleteConfirm}
        title={hardDeleteLabel}
        widthClassName="max-w-md"
        onClose={onCloseDeleteConfirm}
        footer={
          <div className="flex items-center justify-end gap-2">
            <Button
              label={cancelLabel}
              tone="neutral"
              size="sm"
              onClick={onCloseDeleteConfirm}
            />
            <Button
              label={isHardDeleting ? loadingLabel : hardDeleteLabel}
              tone="danger"
              size="sm"
              disabled={isHardDeleting}
              onClick={() => {
                void onConfirmDelete();
              }}
            />
          </div>
        }
      >
        <Typography variant="p" tone="title">
          {hardDeleteMessage}
        </Typography>
      </ModalLayout>

      <InfoModal
        isOpen={blockedReasons.length > 0}
        onClose={onCloseBlocked}
        title="O'chirib bo'lmaydi"
        status="danger"
        widthClassName="max-w-lg"
        message="Bu tovarni hozircha o'chirib bo'lmaydi. Sababi:"
        buttonLabel="Tushunarli"
        onButtonClick={onCloseBlocked}
      >
        <div className="space-y-2">
          {shortBlockedReasons.length > 0 ? (
            shortBlockedReasons.map((reason, index) => (
              <Typography key={`${reason}-${index}`} as="p" variant="caption" tone="muted">
                - {reason}
              </Typography>
            ))
          ) : (
            <Typography variant="caption" tone="muted">
              O'chirishga ruxsat berilmadi.
            </Typography>
          )}
        </div>
      </InfoModal>
    </>
  );
}
