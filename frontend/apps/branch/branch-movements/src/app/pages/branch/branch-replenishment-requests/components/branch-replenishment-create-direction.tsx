import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';

type Props = {
  inputStyle: React.CSSProperties;
  primaryBranchId: number | null;
  primaryBranchName: string;
  userLabel: string;
};

export function BranchReplenishmentCreateDirection({
  inputStyle: _inputStyle,
  primaryBranchId,
  primaryBranchName,
  userLabel,
}: Props) {
  const currentDateLabel = new Date().toLocaleString('uz-UZ');

  return (
    <SectionContainer label="Yo&apos;nalish">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Qayerdan
          </Typography>
          <Typography variant="label" tone="title">
            Asosiy ombor
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Qayerga
          </Typography>
          <Typography variant="label" tone="title">
            {primaryBranchName || (primaryBranchId ? `Filial #${primaryBranchId}` : '-')}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Sana
          </Typography>
          <Typography variant="label" tone="title">
            {currentDateLabel}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Foydalanuvchi
          </Typography>
          <Typography variant="label" tone="title">
            {userLabel || '-'}
          </Typography>
        </ContainerCard>
      </div>
    </SectionContainer>
  );
}
