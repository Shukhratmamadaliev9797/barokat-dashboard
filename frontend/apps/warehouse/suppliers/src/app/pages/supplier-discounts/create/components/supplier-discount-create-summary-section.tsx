import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';

type SupplierDiscountCreateSummarySectionProps = {
  oldTotal: number;
  newTotal: number;
  difference: number;
};

export function SupplierDiscountCreateSummarySection({
  oldTotal,
  newTotal,
  difference,
}: SupplierDiscountCreateSummarySectionProps) {
  return (
    <SectionContainer label="Yakuniy natijalar" containerClassName="!p-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Avvalgi summa
          </Typography>
          <Typography variant="label" tone="title">
            {oldTotal.toLocaleString('ru-RU')}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Yangi summa
          </Typography>
          <Typography variant="label" tone="title">
            {newTotal.toLocaleString('ru-RU')}
          </Typography>
        </ContainerCard>
        <ContainerCard
          style={{
            borderColor:
              difference >= 0
                ? 'var(--color-success,#22c55e)'
                : 'var(--color-danger,#ef4444)',
          }}
        >
          <Typography variant="caption" tone="muted">
            Chegirma farqi
          </Typography>
          <Typography variant="label" tone={difference >= 0 ? 'success' : 'warning'}>
            {difference.toLocaleString('ru-RU')}
          </Typography>
        </ContainerCard>
      </div>
    </SectionContainer>
  );
}
