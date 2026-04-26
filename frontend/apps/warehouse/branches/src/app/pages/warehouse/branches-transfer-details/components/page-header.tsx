import { BackButton } from '@frontend-nx2/ui';
import type { ReactNode } from 'react';
import { BranchesPageHeader } from '../../../../components/branches-page-header';

type BranchesTransferDetailsHeaderProps = {
  id: number;
  titleBadge?: ReactNode;
  onBack: () => void;
};

export function BranchesTransferDetailsHeader({
  id,
  titleBadge,
  onBack,
}: BranchesTransferDetailsHeaderProps) {
  return (
    <BranchesPageHeader
      title="Tovar o'tkazish"
      titleBadge={titleBadge}
      description={`O'tkazma raqami: ${id}`}
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      action={<BackButton onClick={onBack} />}
    />
  );
}
