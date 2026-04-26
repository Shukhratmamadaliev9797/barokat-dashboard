import { PageHeader } from '@frontend-nx2/ui';

export function NetProfitHeader({
  onGoMain,
  onGoReports,
}: {
  onGoMain: () => void;
  onGoReports: () => void;
}) {
  return (
    <PageHeader
      title="Sof foyda"
      description="Sotuvlar bo'yicha sof foyda hisobotini ko'ring."
      breadcrumbItems={[
        { label: 'Asosiy ombor', onClick: onGoMain },
        { label: 'Hisobotlar', onClick: onGoReports },
        { label: 'Sof foyda' },
      ]}
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M4 17l5-5 4 4 7-8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 10V4h-6"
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
