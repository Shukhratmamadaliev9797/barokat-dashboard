import { PageHeader } from '@frontend-nx2/ui';

type SupplierAktSverkaPageHeaderProps = {
  onOpenSuppliers: () => void;
  onOpenAktSverka: () => void;
};

export function SupplierAktSverkaPageHeader({
  onOpenSuppliers,
  onOpenAktSverka,
}: SupplierAktSverkaPageHeaderProps) {
  return (
    <PageHeader
      title="Ta'minotchi akt-sverkasi"
      description="Ta'minotchilar bo'yicha akt-sverka ro'yxatini ko'ring."
      breadcrumbItems={[
        { label: "Ta'minotchilar", onClick: onOpenSuppliers },
        { label: "Ta'minotchi akt-sverkasi", onClick: onOpenAktSverka },
      ]}
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
    />
  );
}
