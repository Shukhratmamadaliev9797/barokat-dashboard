import { IconOutlineButton, PageHeader } from '@frontend-nx2/ui';

type SupplierDiscountsPageHeaderProps = {
  onOpenSuppliers: () => void;
  onOpenDiscounts: () => void;
  onCreate: () => void;
};

export function SupplierDiscountsPageHeader({
  onOpenSuppliers,
  onOpenDiscounts,
  onCreate,
}: SupplierDiscountsPageHeaderProps) {
  return (
    <PageHeader
      title="Taminotchidan chegirma olish"
      description="Chegirma hujjatlarini ko'ring va yangilarini yarating."
      breadcrumbItems={[
        { label: "Ta'minotchilar", onClick: onOpenSuppliers },
        { label: 'Chegirmalar', onClick: onOpenDiscounts },
      ]}
      action={
        <IconOutlineButton
          label="Yangi chegirma"
          size="sm"
          icon={<DiscountIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={onCreate}
        />
      }
    />
  );
}

function DiscountIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 15 6-6" />
      <circle cx="9.5" cy="9.5" r="1.5" />
      <circle cx="14.5" cy="14.5" r="1.5" />
      <path d="M7 3h10l4 4v10l-4 4H7l-4-4V7z" />
    </svg>
  );
}
