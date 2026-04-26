import { BackButton } from '@frontend-nx2/ui';
import { BranchesPageHeader } from '../../../../components/branches-page-header';

type BranchesOrderCreateHeaderProps = {
  onBack: () => void;
  title: string;
  description: string;
};

export function BranchesOrderCreateHeader({
  onBack,
  title,
  description,
}: BranchesOrderCreateHeaderProps) {
  return (
    <BranchesPageHeader
      title={title}
      description={description}
      icon={
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      action={
        <BackButton onClick={onBack} />
      }
    />
  );
}
