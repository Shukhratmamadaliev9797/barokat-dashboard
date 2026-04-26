import { PageHeader } from '@frontend-nx2/ui';

type WorkerAktSverkaHeaderProps = {
  onGoMain: () => void;
  onGoPage: () => void;
};

export function WorkerAktSverkaHeader({
  onGoMain,
  onGoPage,
}: WorkerAktSverkaHeaderProps) {
  return (
    <PageHeader
      title="Hodim akt-sverkasi"
      description="Hodimlar bo'yicha akt-sverka ro'yxati va saldolarni ko'ring."
      breadcrumbItems={[
        { label: 'Asosiy ombor', onClick: onGoMain },
        { label: 'Hodim akt-sverkasi', onClick: onGoPage },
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

