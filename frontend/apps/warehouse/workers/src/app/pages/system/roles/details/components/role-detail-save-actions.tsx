import { useTranslation } from '@frontend-nx2/i18n';
import { Button, Typography } from '@frontend-nx2/ui';

type RoleDetailSaveActionsProps = {
  error: string;
  saving: boolean;
  onSave: () => void;
};

export function RoleDetailSaveActions({
  error,
  saving,
  onSave,
}: RoleDetailSaveActionsProps) {
  const { t } = useTranslation();

  return (
    <>
      {error ? (
        <Typography variant="caption" tone="warning">
          {error}
        </Typography>
      ) : null}
      <div className="flex justify-end">
        <Button
          label={saving ? t('common.sending') : t('app.systemUsersCreate.save')}
          tone="primary"
          size="sm"
          onClick={onSave}
          disabled={saving}
        />
      </div>
    </>
  );
}

