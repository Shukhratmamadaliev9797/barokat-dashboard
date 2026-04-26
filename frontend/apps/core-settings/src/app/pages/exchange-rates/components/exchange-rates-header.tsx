import { IconOutlineButton, PageHeader } from '@frontend-nx2/ui';

type ExchangeRatesHeaderProps = {
  onOpenCreate: () => void;
  onNavigateHome: () => void;
};

export function ExchangeRatesHeader({
  onOpenCreate,
  onNavigateHome,
}: ExchangeRatesHeaderProps) {
  return (
    <PageHeader
      title="Valyuta kursi"
      description="USD/UZS kurslari va tarixini boshqarish."
      icon={
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="M12 1v22M17 5H9a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8H6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      breadcrumbItems={[
        { label: 'Umumiy', onClick: onNavigateHome },
        { label: 'Valyuta kursi' },
      ]}
      action={
        <IconOutlineButton
          label="Yangi valyuta"
          size="sm"
          icon={<ExchangeRateCreateIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={onOpenCreate}
        />
      }
    />
  );
}

function ExchangeRateCreateIcon({ size = 16 }: { size?: number }) {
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
      <path d="M12 1v22M17 5H9a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8H6" />
      <path d="M19 3v4M17 5h4" />
    </svg>
  );
}
