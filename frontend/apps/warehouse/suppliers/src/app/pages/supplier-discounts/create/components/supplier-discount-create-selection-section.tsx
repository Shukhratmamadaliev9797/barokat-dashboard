import { SearchSelectInput, SectionContainer } from '@frontend-nx2/ui';

type SupplierDiscountCreateSelectionSectionProps = {
  supplierId: string;
  selectedSupplierName: string;
  selectedIncomingDocumentNumber?: string;
  loadingIncomings: boolean;
  onOpenSupplierModal: () => void;
  onOpenIncomingModal: () => void;
};

export function SupplierDiscountCreateSelectionSection({
  supplierId,
  selectedSupplierName,
  selectedIncomingDocumentNumber,
  loadingIncomings,
  onOpenSupplierModal,
  onOpenIncomingModal,
}: SupplierDiscountCreateSelectionSectionProps) {
  return (
    <SectionContainer label="Ta'minotchi va kirim" containerClassName="!p-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <SearchSelectInput
          label="Ta'minotchi"
          value={supplierId ? selectedSupplierName : "Ta'minotchi tanlang"}
          onChange={() => undefined}
          readOnly
          onClick={onOpenSupplierModal}
          inputClassName="cursor-pointer"
        />
        <SearchSelectInput
          label="Kirim hujjati"
          value={
            selectedIncomingDocumentNumber
              ? selectedIncomingDocumentNumber
              : loadingIncomings
                ? 'Yuklanmoqda...'
                : 'Kirim tanlanmagan'
          }
          onChange={() => undefined}
          readOnly
          onClick={onOpenIncomingModal}
          inputClassName="cursor-pointer"
          inputStyle={{ backgroundColor: 'var(--color-panel-muted)' }}
        />
      </div>
    </SectionContainer>
  );
}
