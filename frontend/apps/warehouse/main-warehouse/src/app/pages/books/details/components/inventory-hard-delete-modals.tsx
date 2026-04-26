import { Button, InfoModal, ModalLayout, Typography } from '@frontend-nx2/ui';

type Props = {
  isDeleteOpen: boolean;
  onCloseDelete: () => void;
  onConfirmDelete: () => void;
  isDeleting: boolean;
  cancelLabel: string;
  loadingLabel: string;
  blockedReasons: string[];
  onCloseBlocked: () => void;
};

export function InventoryHardDeleteModals({
  isDeleteOpen,
  onCloseDelete,
  onConfirmDelete,
  isDeleting,
  cancelLabel,
  loadingLabel,
  blockedReasons,
  onCloseBlocked,
}: Props) {
  return (
    <>
      <ModalLayout
        isOpen={isDeleteOpen}
        title="O'chirish"
        widthClassName="max-w-md"
        onClose={onCloseDelete}
        footer={
          <div className="flex items-center justify-end gap-2">
            <Button label={cancelLabel} tone="neutral" size="sm" onClick={onCloseDelete} />
            <Button
              label={isDeleting ? loadingLabel : "O'chirish"}
              tone="danger"
              size="sm"
              disabled={isDeleting}
              onClick={onConfirmDelete}
            />
          </div>
        }
      >
        <Typography variant="p" tone="title">
          Bu amal qaytarilmaydi. Mahsulot butunlay o'chiriladi.
        </Typography>
      </ModalLayout>

      <InfoModal
        isOpen={blockedReasons.length > 0}
        onClose={onCloseBlocked}
        title="O'chirib bo'lmaydi"
        status="danger"
        buttonLabel="Tushunarli"
        widthClassName="max-w-lg"
        message="Bu mahsulotni hozircha o'chirib bo'lmaydi. Sababi:"
        onButtonClick={onCloseBlocked}
      >
        <div className="space-y-2">
          {blockedReasons.length > 0 ? (
            blockedReasons.map((reason, index) => (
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
