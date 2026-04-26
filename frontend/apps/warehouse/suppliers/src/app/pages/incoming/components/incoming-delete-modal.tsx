import { Card, FormActions, Typography } from '@frontend-nx2/ui';

type IncomingDeleteModalProps = {
  isOpen: boolean;
  isDeleting: boolean;
  cancelLabel: string;
  deleteLabel: string;
  loadingLabel: string;
  onClose: () => void;
  onConfirm: () => Promise<void>;
};

export function IncomingDeleteModal({
  isOpen,
  isDeleting,
  cancelLabel,
  deleteLabel,
  loadingLabel,
  onClose,
  onConfirm,
}: IncomingDeleteModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[140] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0"
        style={{ backgroundColor: 'var(--color-black-medium)' }}
        onClick={() => {
          if (!isDeleting) onClose();
        }}
        aria-label="close-delete-modal"
      />
      <Card
        className="relative w-full max-w-md space-y-4 p-5"
        style={{
          backgroundColor: 'var(--color-panel-strong)',
          borderColor: 'var(--color-slate-border)',
        }}
      >
        <Typography variant="h5" tone="white">
          Kirimni o'chirish
        </Typography>
        <Typography variant="caption" tone="muted">
          Ushbu kirimni o'chirmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi.
        </Typography>
        <FormActions
          isSubmitting={isDeleting}
          onCancel={onClose}
          onSubmit={() => {
            void onConfirm();
          }}
          cancelLabel={cancelLabel}
          submitLabel={deleteLabel}
          submittingLabel={loadingLabel}
        />
      </Card>
    </div>
  );
}
