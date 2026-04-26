import { IconOutlineButton } from '@frontend-nx2/ui';
import { BranchesPageHeader } from '../../../../components/branches-page-header';

export function BranchesTransfersPageHeader({
  onCreate,
}: {
  onCreate: () => void;
}) {
  return (
    <BranchesPageHeader
      title="Filial o'tkazmalari"
      description="Ombordan filliallarga qilingan o'tkazmalar ro'yxati."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M7 7h12M19 7l-3-3M19 7l-3 3M17 17H5M5 17l3-3M5 17l3 3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      action={
        <IconOutlineButton
          label="Yangi o'tkazma"
          size="sm"
          icon={<BranchTransferCreateIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={onCreate}
        />
      }
    />
  );
}

function BranchTransferCreateIcon({ size = 16 }: { size?: number }) {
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
      <path d="M7 7h12M19 7l-3-3M19 7l-3 3" />
      <path d="M17 17H5M5 17l3-3M5 17l3 3" />
      <path d="M4 3v4M2 5h4" />
    </svg>
  );
}
