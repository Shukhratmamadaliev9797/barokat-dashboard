import { useTranslation } from '@frontend-nx2/i18n';
import { ContainerCard, CurrencyInput, TimeInput, Typography } from '@frontend-nx2/ui';

import { userCreateSectionCardStyle } from '../utils/user-create-form.utils';

type UserCreateWorkSalarySectionProps = {
  arrivalTimeValue: string;
  departureTimeValue: string;
  onArrivalTimeChange: (value: string) => void;
  onDepartureTimeChange: (value: string) => void;
};

export function UserCreateWorkSalarySection({
  arrivalTimeValue,
  departureTimeValue,
  onArrivalTimeChange,
  onDepartureTimeChange,
}: UserCreateWorkSalarySectionProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        {t('app.systemUsersCreate.workScheduleSalary')}
      </Typography>
      <ContainerCard className="space-y-3 p-4" style={userCreateSectionCardStyle}>
        <div className="grid gap-4 md:grid-cols-3">
          <CurrencyInput
            name="monthlySalary"
            label={t('app.systemUsersCreate.monthlySalary')}
            currency="UZS"
            required
          />
          <TimeInput
            label={t('app.systemUsersCreate.arrivalTime')}
            value={arrivalTimeValue}
            onChange={onArrivalTimeChange}
          />
          <TimeInput
            label={t('app.systemUsersCreate.departureTime')}
            value={departureTimeValue}
            onChange={onDepartureTimeChange}
          />
        </div>
      </ContainerCard>
    </div>
  );
}

