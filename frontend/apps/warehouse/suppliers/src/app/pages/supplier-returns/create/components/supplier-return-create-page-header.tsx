import { BackButton, PageHeader } from '@frontend-nx2/ui';

type Props = {
  isEditMode: boolean;
  suppliersPath: string;
  returnsPath: string;
  onOpenPath: (path: string) => void;
};

export function SupplierReturnCreatePageHeader({
  isEditMode,
  suppliersPath,
  returnsPath,
  onOpenPath,
}: Props) {
  return (
    <PageHeader
      title={
        isEditMode
          ? 'Taminotchiga tovar qaytarishni tahrirlash'
          : 'Taminotchiga tovar qaytarish'
      }
      description={
        isEditMode
          ? 'Tovar qaytarish hujjatini yangilang.'
          : 'Yangi tovar qaytarish hujjatini yarating.'
      }
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M3 7h14a4 4 0 1 1 0 8h-9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 11 3 15l4 4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      breadcrumbItems={[
        { label: "Ta'minotchilar", onClick: () => onOpenPath(suppliersPath) },
        { label: 'Qaytarishlar', onClick: () => onOpenPath(returnsPath) },
        { label: isEditMode ? 'Tahrirlash' : 'Yangi qaytarish' },
      ]}
      action={<BackButton onClick={() => onOpenPath(returnsPath)} />}
    />
  );
}
