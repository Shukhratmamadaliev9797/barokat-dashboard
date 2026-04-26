import { IconOutlineButton } from '@frontend-nx2/ui';
import { BranchesPageHeader } from '../../../../components/branches-page-header';

export function BranchesWorkersHeader({ onCreate }: { onCreate: () => void }) {
  return (
    <BranchesPageHeader
      title="Fillial hodimlari"
      description="Fillialga biriktirilgan hodimlar ro'yxati va rollari."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      }
      action={
        <IconOutlineButton
          label="Yangi hodim"
          size="sm"
          icon={
            <svg
              viewBox="0 0 24 24"
              width={16}
              height={16}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="3" />
              <path d="M19 8v6" />
              <path d="M16 11h6" />
            </svg>
          }
          iconColor="var(--color-green)"
          onClick={onCreate}
        />
      }
    />
  );
}
