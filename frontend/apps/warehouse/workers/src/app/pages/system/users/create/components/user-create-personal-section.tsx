import { useTranslation } from '@frontend-nx2/i18n';
import { ContainerCard, Input, PhoneInput, Typography } from '@frontend-nx2/ui';
import { userCreateSectionCardStyle } from '../utils/user-create-form.utils';

export function UserCreatePersonalSection() {
  const { t } = useTranslation();

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        {t('app.systemUsersCreate.personalInfo')}
      </Typography>
      <ContainerCard className="space-y-3 p-4" style={userCreateSectionCardStyle}>
        <div className="grid gap-4 md:grid-cols-2">
          <Input name="name" label={t('app.systemUsersCreate.name')} required />
          <Input name="surname" label={t('app.systemUsersCreate.surname')} required />
          <PhoneInput name="phoneNumber" label={t('app.systemUsersCreate.phone')} required />
          <Input
            name="email"
            type="email"
            label={t('app.systemUsersCreate.email')}
          />
          <Input
            name="address"
            label={t('app.systemUsersCreate.address')}
            className="md:col-span-2"
            required
          />
        </div>
      </ContainerCard>
    </div>
  );
}

