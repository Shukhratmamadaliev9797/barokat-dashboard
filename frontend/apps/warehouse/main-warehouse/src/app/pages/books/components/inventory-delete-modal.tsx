import { Button, Card, Typography } from '@frontend-nx2/ui';

type InventoryDeleteModalProps = {
  isOpen: boolean;
  isDeleting: boolean;
  title: string;
  message: string;
  cancelLabel: string;
  confirmLabel: string;
  loadingLabel: string;
  onClose: () => void;
  onConfirm: () => Promise<void>;
};

export function InventoryDeleteModal({
  isOpen,
  isDeleting,
  title,
  message,
  cancelLabel,
  confirmLabel,
  loadingLabel,
  onClose,
  onConfirm,
}: InventoryDeleteModalProps) {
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
          {title}
        </Typography>
        <Typography variant="caption" tone="muted">
          {message}
        </Typography>
        <div className="flex items-center justify-end gap-2">
          <Button
            type="button"
            tone="neutral"
            size="sm"
            label={cancelLabel}
            onClick={onClose}
            disabled={isDeleting}
          />
          <Button
            type="button"
            tone="neutral"
            size="sm"
            label={isDeleting ? loadingLabel : confirmLabel}
            onClick={() => {
              void onConfirm();
            }}
            disabled={isDeleting}
          />
        </div>
      </Card>
    </div>
  );
}
