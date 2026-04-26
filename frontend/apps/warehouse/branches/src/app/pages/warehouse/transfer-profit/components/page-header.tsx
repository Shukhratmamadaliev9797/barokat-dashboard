import { PageHeader } from '@frontend-nx2/ui';

type TransferProfitHeaderProps = {
  onGoMain: () => void;
  onGoReports: () => void;
};

export function TransferProfitHeader({
  onGoMain,
  onGoReports,
}: TransferProfitHeaderProps) {
  return (
    <PageHeader
      title="O'tkazma foydasi"
      description="Filliallarga o'tkazilgan mahsulotlar bo'yicha foyda hisobotini ko'ring."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M4 16V8m5 8V4m5 12v-6m5 6V6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      breadcrumbItems={[
        { label: 'Asosiy ombor', onClick: onGoMain },
        { label: 'Hisobotlar', onClick: onGoReports },
        { label: "O'tkazma foydasi" },
      ]}
    />
  );
}
