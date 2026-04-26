import { IconOutlineButton } from '@frontend-nx2/ui';
import { BranchesPageHeader } from '../../../../components/branches-page-header';

export function BranchesPaymentsPageHeader({
  onCreate,
}: {
  onCreate: () => void;
}) {
  return (
    <BranchesPageHeader
      title="Fillial to'lovi"
      description="Filliallar bo'yicha to'lovlar va joriy balanslar."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M12 1v22M17 5H9a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8H6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      action={
        <IconOutlineButton
          label="Yangi to'lov"
          size="sm"
          onClick={onCreate}
          icon={<PaymentIcon size={16} />}
          iconColor="var(--color-cyan-accent)"
        />
      }
    />
  );
}

function PaymentIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 12h8M8 9.5h2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
