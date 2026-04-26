import { BackButton, PageHeader } from '@frontend-nx2/ui';

type IncomingCreatePageHeaderProps = {
  isEditMode: boolean;
  onOpenSuppliers: () => void;
  onOpenIncomingList: () => void;
  onBack: () => void;
};

export function IncomingCreatePageHeader({
  isEditMode,
  onOpenSuppliers,
  onOpenIncomingList,
  onBack,
}: IncomingCreatePageHeaderProps) {
  return (
    <PageHeader
      title={isEditMode ? "Kirimni tahrirlash" : "Yangi kirim qo'shish"}
      description="Kirim ma'lumotlarini kiriting va tasdiqlang."
      breadcrumbItems={[
        { label: "Ta'minotchilar", onClick: onOpenSuppliers },
        { label: "Kirimlar ro'yxati", onClick: onOpenIncomingList },
        { label: isEditMode ? "Kirimni tahrirlash" : "Yangi kirim qo'shish" },
      ]}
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
      action={<BackButton onClick={onBack} />}
    />
  );
}
