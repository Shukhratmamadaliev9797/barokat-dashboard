import { useTranslation } from '@frontend-nx2/i18n';
import {
  ContainerCard,
  formatUzPhoneInput,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { SystemUser } from '../../../services/system-access.api';

type UserPersonalInfoSectionProps = {
  user: SystemUser;
  fullName: string;
};

export function UserPersonalInfoSection({
  user,
  fullName,
}: UserPersonalInfoSectionProps) {
  const { t } = useTranslation();

  return (
    <SectionContainer label={t('app.systemUsersDetails.personalInfo')}>
      <div className="grid gap-3 md:grid-cols-3">
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            {t('app.systemUsersCreate.name')}
          </Typography>
          <Typography variant="label" tone="title">
            {fullName}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            {t('app.systemUsersCreate.phone')}
          </Typography>
          <Typography variant="label" tone="title">
            {user.phoneNumber ? formatUzPhoneInput(String(user.phoneNumber)) : '-'}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            {t('app.systemUsersCreate.email')}
          </Typography>
          <Typography variant="label" tone="title">
            {user.email || '-'}
          </Typography>
        </ContainerCard>
        <ContainerCard className="col-span-full">
          <Typography variant="caption" tone="muted">
            {t('app.systemUsersCreate.address')}
          </Typography>
          <Typography variant="label" tone="title">
            {user.address || '-'}
          </Typography>
        </ContainerCard>
      </div>
    </SectionContainer>
  );
}
