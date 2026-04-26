import { IconOutlineButton, PageHeader } from '@frontend-nx2/ui';

type Props = {
  suppliersPath: string;
  returnsPath: string;
  onOpenPath: (path: string) => void;
};

export function SupplierReturnsPageHeader({
  suppliersPath,
  returnsPath,
  onOpenPath,
}: Props) {
  return (
    <PageHeader
      title="Taminotchiga tovar qaytarish"
      description="Qaytarish hujjatlarini ko'ring va yangilarini yarating."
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
      ]}
      action={
        <IconOutlineButton
          label="Tovar qaytarish"
          size="sm"
          icon={<SupplierReturnIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={() => onOpenPath(`${returnsPath}/new`)}
        />
      }
    />
  );
}

function SupplierReturnIcon({ size = 16 }: { size?: number }) {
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
      <path d="M3 7h14a4 4 0 1 1 0 8h-9" />
      <path d="M7 11 3 15l4 4" />
      <path d="M17 3v4M15 5h4" />
    </svg>
  );
}
