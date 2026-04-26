import { useTranslation } from '@frontend-nx2/i18n';
import { ContainerCard, Input, PasswordInput, Typography } from '@frontend-nx2/ui';

import { userCreateSectionCardStyle } from '../utils/user-create-form.utils';

export function UserCreateLoginSection() {
  const { t } = useTranslation();

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        {t('app.systemUsersCreate.loginCredentials')}
      </Typography>
      <ContainerCard className="space-y-3 p-4" style={userCreateSectionCardStyle}>
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            name="username"
            label={t('app.systemUsersCreate.username')}
            placeholder={t('app.systemUsersCreate.optional')}
          />
          <PasswordInput
            name="password"
            label={t('app.systemUsersCreate.password')}
            placeholder={t('app.systemUsersCreate.optional')}
          />
        </div>
      </ContainerCard>
    </div>
  );
}

