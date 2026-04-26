import type { ReactNode } from 'react';
import { BackButton, PageHeader } from '@frontend-nx2/ui';

type Props = {
  onBack: () => void;
  onOpenSelf: () => void;
  onOpenRoot: () => void;
  titleBadge?: ReactNode;
};

export function InventoryCreatePageHeader({
  onBack,
  onOpenRoot,
  onOpenSelf,
  titleBadge,
}: Props) {
  return (
    <PageHeader
      title="Yangi inventarizatsiya"
      titleBadge={titleBadge}
      description="Inventarizatsiya hujjatini yaratish va mahsulotlar bo'yicha hisoblash."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M4 5h16M4 12h16M4 19h10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      }
      breadcrumbItems={[
        { label: 'Inspeksiya', onClick: onOpenRoot },
        { label: 'Inventarizatsiya', onClick: onBack },
        { label: 'Yangi', onClick: onOpenSelf },
      ]}
      action={<BackButton onClick={onBack} />}
    />
  );
}
