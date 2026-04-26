import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';

type SupplierDiscountCreateMetaSectionProps = {
  currentUserName: string;
};

export function SupplierDiscountCreateMetaSection({
  currentUserName,
}: SupplierDiscountCreateMetaSectionProps) {
  return (
    <SectionContainer label="Asosiy ma'lumotlar" containerClassName="!p-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Sana
          </Typography>
          <Typography as="div" variant="label" tone="title" className="mt-1">
            {new Date().toLocaleString('uz-UZ')}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Foydalanuvchi
          </Typography>
          <Typography as="div" variant="label" tone="title" className="mt-1">
            {currentUserName}
          </Typography>
        </ContainerCard>
      </div>
    </SectionContainer>
  );
}
