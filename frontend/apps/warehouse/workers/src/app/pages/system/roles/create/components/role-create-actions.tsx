import { useTranslation } from '@frontend-nx2/i18n';
import { Button } from '@frontend-nx2/ui';

type RoleCreateActionsProps = {
  submitting: boolean;
  onCancel: () => void;
};

export function RoleCreateActions({
  submitting,
  onCancel,
}: RoleCreateActionsProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-end gap-2">
      <Button
        label={t('app.systemUsersCreate.cancel')}
        tone="neutral"
        size="sm"
        onClick={onCancel}
      />
      <Button
        label={submitting ? t('common.sending') : t('app.systemUsersCreate.save')}
        tone="primary"
        size="sm"
        type="submit"
        disabled={submitting}
      />
    </div>
  );
}

