import { BackButton, Button, PageHeader } from '@frontend-nx2/ui';

type SupplierAktSverkaDetailPageHeaderProps = {
  heading: string;
  onOpenSuppliers: () => void;
  onOpenList: () => void;
  onPrint: () => void;
  onBack: () => void;
  disablePrint: boolean;
};

export function SupplierAktSverkaDetailPageHeader({
  heading,
  onOpenSuppliers,
  onOpenList,
  onPrint,
  onBack,
  disablePrint,
}: SupplierAktSverkaDetailPageHeaderProps) {
  return (
    <PageHeader
      title="Ta'minotchi akt-sverkasi"
      description="Ta'minotchi bo'yicha qarzdorlik va to'lovlar harakati."
      icon={
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M8 3h8m-8 4h8m-8 4h8m-8 4h5M6 3h.01M6 7h.01M6 11h.01M6 15h.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      breadcrumbItems={[
        { label: "Ta'minotchilar", onClick: onOpenSuppliers },
        { label: 'Akt-sverka', onClick: onOpenList },
        { label: heading },
      ]}
      action={
        <div className="flex items-center gap-2">
          <Button
            label="Chop etish"
            size="sm"
            tone="neutralMono"
            icon={
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M7 9V4h10v5M7 14H5a2 2 0 0 1-2-2v-1a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1a2 2 0 0 1-2 2h-2"
                  stroke="#0ea5e9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 14h10v6H7z"
                  stroke="#22c55e"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
            onClick={onPrint}
            disabled={disablePrint}
          />
          <BackButton onClick={onBack} />
        </div>
      }
    />
  );
}
