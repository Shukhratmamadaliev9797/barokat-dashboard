import { SectionContainer, Typography } from '@frontend-nx2/ui';

export function SupplierDiscountCreateLoadingState() {
  return (
    <SectionContainer label="Yuklanmoqda" containerClassName="!p-3">
      <Typography variant="caption" tone="muted">
        Chegirma ma'lumotlari yuklanmoqda...
      </Typography>
    </SectionContainer>
  );
}
