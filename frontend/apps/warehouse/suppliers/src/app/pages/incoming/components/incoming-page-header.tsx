import { IconOutlineButton, PageHeader } from '@frontend-nx2/ui';

type IncomingPageHeaderProps = {
  pageTitle: string;
  addIncomingLabel: string;
  onOpenSuppliers: () => void;
  onOpenIncomingPage: () => void;
  onOpenCreatePage: () => void;
};

export function IncomingPageHeader({
  pageTitle,
  addIncomingLabel,
  onOpenSuppliers,
  onOpenIncomingPage,
  onOpenCreatePage,
}: IncomingPageHeaderProps) {
  return (
    <PageHeader
      title={pageTitle}
      description="Ta'minotchilardan kelgan kirimlarni boshqaring."
      breadcrumbItems={[
        { label: "Ta'minotchilar", onClick: onOpenSuppliers },
        { label: pageTitle, onClick: onOpenIncomingPage },
      ]}
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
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
      action={
        <IconOutlineButton
          label={addIncomingLabel.replace(/^\+\s*/, '')}
          size="sm"
          icon={<IncomingCreateIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={onOpenCreatePage}
        />
      }
    />
  );
}

function IncomingCreateIcon({ size = 16 }: { size?: number }) {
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
      <path d="M3 7h18l-2 11H5L3 7Z" />
      <path d="M9 11h6M12 11V4" />
    </svg>
  );
}
