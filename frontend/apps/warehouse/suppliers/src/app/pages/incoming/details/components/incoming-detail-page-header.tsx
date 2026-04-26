import { PageHeader } from '@frontend-nx2/ui';
import type { ReactNode } from 'react';

type IncomingDetailPageHeaderProps = {
  onOpenSuppliers: () => void;
  onOpenIncomingList: () => void;
  action: ReactNode;
};

export function IncomingDetailPageHeader({
  onOpenSuppliers,
  onOpenIncomingList,
  action,
}: IncomingDetailPageHeaderProps) {
  return (
    <PageHeader
      title="Kirim ma'lumotlari"
      description="Kirim tafsilotlari va tasdiqlash amallari."
      icon={
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="M3 7h18l-2 11H5L3 7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 11h6M12 11V4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      breadcrumbItems={[
        { label: "Ta'minotchilar", onClick: onOpenSuppliers },
        { label: "Kirimlar ro'yhati", onClick: onOpenIncomingList },
        { label: "Kirim ma'lumotlari" },
      ]}
      action={action}
    />
  );
}
