import { IconOutlineButton, PageHeader } from '@frontend-nx2/ui';

type AdvancePaymentPageHeaderProps = {
  onCreate: () => void;
};

export function AdvancePaymentPageHeader({
  onCreate,
}: AdvancePaymentPageHeaderProps) {
  return (
    <PageHeader
      title="Hodimga to'lov"
      description="Hodimlar uchun avans va oylik to'lovlarini boshqaring."
      icon={
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="M3 7h18M7 3v4m10-4v4M6 11h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 14v4M10 16h4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      action={
        <IconOutlineButton
          label="Hodimga to'lov"
          size="sm"
          icon={
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 7h15a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7Z" />
              <path d="M16 13h5" />
              <circle cx="16" cy="13" r="1" />
            </svg>
          }
          iconColor="var(--color-cyan-accent)"
          onClick={onCreate}
        />
      }
    />
  );
}
