import { useTranslation } from '@frontend-nx2/i18n';
import { IconOutlineButton, PageHeader } from '@frontend-nx2/ui';

type SystemUsersPageHeaderProps = {
  onOpenWorkers: () => void;
  onCreate: () => void;
};

export function SystemUsersPageHeader({
  onOpenWorkers,
  onCreate,
}: SystemUsersPageHeaderProps) {
  const { t } = useTranslation();

  return (
    <PageHeader
      title={t('app.systemUsers.title')}
      description="Foydalanuvchilarni ko'ring, filtrlash va boshqarish amallarini bajaring."
      breadcrumbItems={[
        { label: 'Hodimlar', onClick: onOpenWorkers },
        { label: t('app.systemUsers.title') },
      ]}
      icon={
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="9"
            cy="7"
            r="4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 21v-2a4 4 0 0 0-3-3.87"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 3.13a4 4 0 0 1 0 7.75"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      action={
        <IconOutlineButton
          label="Yangi hodim"
          size="sm"
          icon={<UserCreateIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={onCreate}
        />
      }
    />
  );
}

function UserCreateIcon({ size = 16 }: { size?: number }) {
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
      <circle cx="9" cy="7" r="4" />
      <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
      <path d="M19 8v6M16 11h6" />
    </svg>
  );
}
