import { PageHeader } from '@frontend-nx2/ui';

type SalesReportsHeaderProps = {
  onGoMainWarehouse: () => void;
  onGoReports: () => void;
};

export function SalesReportsHeader({
  onGoMainWarehouse,
  onGoReports,
}: SalesReportsHeaderProps) {
  return (
    <PageHeader
      title="Kassa kitobi"
      description="Kassa bo'yicha kirim-chiqim jurnalini ko'ring."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M8 3h8m-8 4h8m-8 4h8m-8 4h5M6 3h.01M6 7h.01M6 11h.01M6 15h.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      breadcrumbItems={[
        { label: 'Asosiy ombor', onClick: onGoMainWarehouse },
        { label: 'Hisobotlar', onClick: onGoReports },
        { label: 'Kassa kitobi' },
      ]}
    />
  );
}

