import {
  ContainerCard,
  FilterSelect,
  SearchSelectInput,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { SupplierReturnCreatePageProps } from '../types';

export function SupplierReturnCreateInfoSections({
  controller,
}: SupplierReturnCreatePageProps) {
  return (
    <>
      <SectionContainer label="Asosiy ma'lumotlar" containerClassName="!p-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <ContainerCard>
            <Typography variant="caption" tone="muted">
              Sana
            </Typography>
            <Typography as="div" variant="label" tone="title" className="mt-1">
              {new Date().toLocaleString('uz-UZ')}
            </Typography>
          </ContainerCard>
          <ContainerCard>
            <Typography variant="caption" tone="muted">
              Foydalanuvchi
            </Typography>
            <Typography as="div" variant="label" tone="title" className="mt-1">
              {controller.currentUserName}
            </Typography>
          </ContainerCard>
        </div>
      </SectionContainer>

      <SectionContainer
        label="To'lov va ta'minotchi ma'lumotlari"
        containerClassName="!p-3"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <SearchSelectInput
            label="Ta'minotchi"
            value={controller.selectedSupplierName || "Ta'minotchi qidiring"}
            onChange={() => undefined}
            readOnly
            onClick={controller.openSupplierSearch}
            inputClassName="cursor-pointer"
          />
          <FilterSelect
            label="To'lov turi"
            value={controller.paymentType}
            onChange={(value) =>
              controller.setPaymentType(value as "So'm" | 'Dollar' | 'Karta')
            }
            options={[
              { value: "So'm", label: "So'm" },
              { value: 'Dollar', label: 'Dollar' },
              { value: 'Karta', label: 'Karta' },
            ]}
          />
        </div>
      </SectionContainer>
    </>
  );
}
