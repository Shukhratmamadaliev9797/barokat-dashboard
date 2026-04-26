import { BackButton, PageHeader } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';

type Props = {
  isEditMode: boolean;
  onOpenSuppliers: () => void;
  onBack: () => void;
};

export function SupplierCreatePageHeader({
  isEditMode,
  onOpenSuppliers,
  onBack,
}: Props) {
  const { t } = useTranslation();
  return (
    <PageHeader
      title={isEditMode ? "Ta'minotchini tahrirlash" : t('app.suppliers.createTitle')}
      description="Ta'minotchi ma'lumotlarini kiriting."
      breadcrumbItems={[
        { label: "Ta'minotchilar", onClick: onOpenSuppliers },
        { label: isEditMode ? "Ta'minotchini tahrirlash" : t('app.suppliers.createTitle') },
      ]}
      action={<BackButton onClick={onBack} />}
    />
  );
}
