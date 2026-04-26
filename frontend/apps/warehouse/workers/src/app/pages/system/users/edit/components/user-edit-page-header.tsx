import { useTranslation } from '@frontend-nx2/i18n';
import { BackButton, PageHeader } from '@frontend-nx2/ui';

type UserEditPageHeaderProps = {
  onBack: () => void;
  onOpenWorkers: () => void;
  onOpenUsers: () => void;
};

export function UserEditPageHeader({
  onBack,
  onOpenWorkers,
  onOpenUsers,
}: UserEditPageHeaderProps) {
  const { t } = useTranslation();

  return (
    <PageHeader
      title={t('app.systemUsers.edit')}
      description="Foydalanuvchi ma'lumotlarini yangilang va tizimda saqlang."
      breadcrumbItems={[
        { label: 'Hodimlar', onClick: onOpenWorkers },
        { label: t('app.systemUsers.title'), onClick: onOpenUsers },
        { label: t('app.systemUsers.edit') },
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
            d="M19 8v6M22 11h-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      action={<BackButton label={t('app.systemUsersCreate.back')} size="sm" onClick={onBack} />}
    />
  );
}

