import { useTranslation } from '@frontend-nx2/i18n';
import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { SystemUser } from '../../../services/system-access.api';
import { resolveSalary, resolveWorkTime } from '../utils/user-details.utils';

type UserWorkInfoSectionProps = {
  user: SystemUser;
};

export function UserWorkInfoSection({ user }: UserWorkInfoSectionProps) {
  const { t } = useTranslation();

  return (
    <SectionContainer label={t('app.systemUsersDetails.workInfo')}>
      <div className="grid gap-3 md:grid-cols-2">
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            {t('app.systemUsersCreate.monthlySalary')}
          </Typography>
          <Typography variant="label" tone="title">
            {resolveSalary(user)}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            {t('app.systemUsers.columns.role')}
          </Typography>
          <Typography variant="label" tone="title">
            {user.role?.name || '-'}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            {t('app.systemUsersCreate.arrivalTime')}
          </Typography>
          <Typography variant="label" tone="title">
            {resolveWorkTime(user, 'start')}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            {t('app.systemUsersCreate.departureTime')}
          </Typography>
          <Typography variant="label" tone="title">
            {resolveWorkTime(user, 'end')}
          </Typography>
        </ContainerCard>
      </div>
    </SectionContainer>
  );
}
