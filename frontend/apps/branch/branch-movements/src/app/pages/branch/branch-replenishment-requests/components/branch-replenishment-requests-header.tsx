import { BackButton, IconOutlineButton, PageHeader } from '@frontend-nx2/ui';

type Props = {
  isCreateOpen: boolean;
  isBranchUser: boolean;
  onToggleCreate: () => void;
};

export function BranchReplenishmentRequestsHeader({
  isCreateOpen,
  isBranchUser,
  onToggleCreate,
}: Props) {
  return (
    <PageHeader
      title={isCreateOpen ? "Yangi so'rov" : "So'rovlar"}
      description="Fillialning omborga yuborgan so'rovlari va ularning holatlari."
      breadcrumbItems={
        isCreateOpen
          ? [
              { label: 'Filial', onClick: onToggleCreate },
              { label: "So'rovlar", onClick: onToggleCreate },
              { label: "Yangi so'rov" },
            ]
          : [{ label: 'Filial' }, { label: "So'rovlar" }]
      }
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M3 4h2l2.2 10.5a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.72L20 8H7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 20a1 1 0 1 0 0-.01M17 20a1 1 0 1 0 0-.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      action={
        isCreateOpen ? (
          <BackButton onClick={onToggleCreate} />
        ) : (
          <IconOutlineButton
            label="Yangi so'rov"
            size="sm"
            icon={<BranchRequestIcon size={16} />}
            iconColor="var(--color-green)"
            disabled={!isBranchUser}
            onClick={onToggleCreate}
          />
        )
      }
    />
  );
}

function BranchRequestIcon({ size = 16 }: { size?: number }) {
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
      <path d="M3 5h2l2 11h10l2-8H7" />
      <circle cx="10" cy="19" r="1" />
      <circle cx="17" cy="19" r="1" />
      <path d="M18 3v4M16 5h4" />
    </svg>
  );
}
