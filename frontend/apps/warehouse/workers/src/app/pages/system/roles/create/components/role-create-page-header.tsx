import { useTranslation } from '@frontend-nx2/i18n';
import { BackButton, PageHeader } from '@frontend-nx2/ui';

type RoleCreatePageHeaderProps = {
  onBack: () => void;
  onOpenWorkers: () => void;
  onOpenRoles: () => void;
};

export function RoleCreatePageHeader({
  onBack,
  onOpenWorkers,
  onOpenRoles,
}: RoleCreatePageHeaderProps) {
  const { t } = useTranslation();

  return (
    <PageHeader
      title={t('app.systemRoles.createTitle')}
      description="Yangi rol yarating va unga ruxsatlarni biriktiring."
      breadcrumbItems={[
        { label: 'Hodimlar', onClick: onOpenWorkers },
        { label: 'Rollar', onClick: onOpenRoles },
        { label: t('app.systemRoles.createTitle') },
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

