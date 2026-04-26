import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';

type Props = {
  currentDateLabel: string;
  currentUserName: string;
  usdRate: string;
};

export function CashFlowCreateInfoSection({
  currentDateLabel,
  currentUserName,
  usdRate,
}: Props) {
  return (
    <SectionContainer label="Asosiy ma'lumotlar">
      <div className="grid gap-3 md:grid-cols-3">
        <ContainerCard className="space-y-1 p-4">
          <Typography variant="caption" tone="muted">
            Sana
          </Typography>
          <Typography variant="label" tone="title">
            {currentDateLabel}
          </Typography>
        </ContainerCard>

        <ContainerCard className="space-y-1 p-4">
          <Typography variant="caption" tone="muted">
            Foydalanuvchi
          </Typography>
          <Typography variant="label" tone="title">
            {currentUserName}
          </Typography>
        </ContainerCard>

        <ContainerCard className="space-y-1 p-4">
          <Typography variant="caption" tone="muted">
            Dollar kursi
          </Typography>
          <Typography variant="label" tone="title">
            {usdRate}
          </Typography>
        </ContainerCard>
      </div>
    </SectionContainer>
  );
}
