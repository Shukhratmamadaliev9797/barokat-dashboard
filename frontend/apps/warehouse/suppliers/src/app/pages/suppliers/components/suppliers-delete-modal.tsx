import { Button, ModalLayout, Typography } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';

type SuppliersDeleteModalProps = {
  isDeleting: boolean;
  onClose: () => void;
  onDelete: () => Promise<void>;
  cancelLabel: string;
  loadingLabel: string;
};

export function SuppliersDeleteModal({
  isDeleting,
  onClose,
  onDelete,
  cancelLabel,
  loadingLabel,
}: SuppliersDeleteModalProps) {
  const { t } = useTranslation();

  return (
    <ModalLayout
      isOpen={true}
      onClose={onClose}
      disableClose={isDeleting}
      title={t('app.suppliers.archiveModal.title')}
      widthClassName="max-w-md"
      footer={
        <>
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
            tone="danger"
            size="sm"
            label={
              isDeleting
                ? loadingLabel
                : t('app.suppliers.archiveModal.confirm')
            }
            onClick={() => void onDelete()}
            disabled={isDeleting}
          />
        </>
      }
    >
      <div className="space-y-4">
        <Typography variant="caption" tone="muted">
          {t('app.suppliers.archiveModal.description')}
        </Typography>
      </div>
    </ModalLayout>
  );
}
