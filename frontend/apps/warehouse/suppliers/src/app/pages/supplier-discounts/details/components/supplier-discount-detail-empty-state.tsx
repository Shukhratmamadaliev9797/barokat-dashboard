import { BackButton, PageHeader, SectionContainer, Typography } from '@frontend-nx2/ui';

type SupplierDiscountDetailEmptyStateProps = {
  onOpenSuppliers: () => void;
  onOpenDiscounts: () => void;
  onBack: () => void;
};

export function SupplierDiscountDetailEmptyState({
  onOpenSuppliers,
  onOpenDiscounts,
  onBack,
}: SupplierDiscountDetailEmptyStateProps) {
  return (
    <section className="space-y-4">
      <PageHeader
        title="Kirim chegirmasi"
        description="Chegirma hujjati tafsilotlari."
        breadcrumbItems={[
          { label: "Ta'minotchilar", onClick: onOpenSuppliers },
          { label: 'Chegirmalar', onClick: onOpenDiscounts },
          { label: 'Tafsilot' },
        ]}
        action={<BackButton onClick={onBack} />}
      />
      <SectionContainer label="Ma'lumot" containerClassName="!p-3">
        <Typography variant="caption" tone="muted">
          Chegirma hujjati topilmadi.
        </Typography>
      </SectionContainer>
    </section>
  );
}
