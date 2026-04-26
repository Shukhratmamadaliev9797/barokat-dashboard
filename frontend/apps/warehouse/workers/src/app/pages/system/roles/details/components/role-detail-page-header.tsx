import { useTranslation } from '@frontend-nx2/i18n';
import { BackButton, PageHeader } from '@frontend-nx2/ui';

type RoleDetailPageHeaderProps = {
  roleName: string;
  roleFallbackLabel: string;
  onBack: () => void;
  onOpenWorkers: () => void;
  onOpenRoles: () => void;
};

export function RoleDetailPageHeader({
  roleName,
  roleFallbackLabel,
  onBack,
  onOpenWorkers,
  onOpenRoles,
}: RoleDetailPageHeaderProps) {
  const { t } = useTranslation();
  const title = roleName || roleFallbackLabel;

  return (
    <PageHeader
      title={title}
      description="Rol ruxsatlarini ko'ring va tahrirlang."
      breadcrumbItems={[
        { label: 'Hodimlar', onClick: onOpenWorkers },
        { label: 'Rollar', onClick: onOpenRoles },
        { label: title },
      ]}
      icon={
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="M12 3L4 7v6c0 5 3.4 8.8 8 9.9 4.6-1.1 8-4.9 8-9.9V7l-8-4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12l2 2 4-4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      action={
        <BackButton label={t('app.systemUsersCreate.back')} size="sm" onClick={onBack} />
      }
    />
  );
}

