import { BackButton, PageHeader } from '@frontend-nx2/ui';

type SupplierDiscountCreatePageHeaderProps = {
  isEditMode: boolean;
  onOpenSuppliers: () => void;
  onOpenDiscounts: () => void;
  onBack: () => void;
};

export function SupplierDiscountCreatePageHeader({
  isEditMode,
  onOpenSuppliers,
  onOpenDiscounts,
  onBack,
}: SupplierDiscountCreatePageHeaderProps) {
  return (
    <PageHeader
      title={
        isEditMode
          ? 'Kirim chegirmasi (tahrirlash)'
          : "Taminotchidan chegirma olish (yaratish)"
      }
      description={
        isEditMode
          ? "Chegirma hujjatini tahrirlang. Saqlashda eski bog'lanishlar hard delete bo'lib qayta yoziladi."
          : "Chegirma hujjatini yaratish va mahsulotlar bo'yicha narxni qayta hisoblash."
      }
      breadcrumbItems={[
        { label: "Ta'minotchilar", onClick: onOpenSuppliers },
        { label: 'Chegirmalar', onClick: onOpenDiscounts },
        { label: isEditMode ? 'Tahrirlash' : 'Yangi chegirma' },
      ]}
      action={<BackButton onClick={onBack} />}
    />
  );
}
