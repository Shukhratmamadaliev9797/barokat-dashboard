import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { SupplierReturnDetailController } from '../types';
import {
  formatSupplierReturnDetailDate,
  supplierReturnPaymentTypeLabel,
} from '../utils';

type Props = {
  controller: SupplierReturnDetailController;
};

export function SupplierReturnDetailInfoSections({ controller }: Props) {
  if (!controller.detail) return null;

  return (
    <>
      <SectionContainer label="Asosiy ma'lumotlar" containerClassName="!p-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <ContainerCard>
            <Typography variant="caption" tone="muted">
              Sana
            </Typography>
            <Typography as="div" variant="label" tone="title" className="mt-1">
              {formatSupplierReturnDetailDate(controller.detail.returnDate)}
            </Typography>
          </ContainerCard>
          <ContainerCard>
            <Typography variant="caption" tone="muted">
              Foydalanuvchi
            </Typography>
            <Typography as="div" variant="label" tone="title" className="mt-1">
              {controller.detail.confirmedBy?.trim() || '-'}
            </Typography>
          </ContainerCard>
        </div>
      </SectionContainer>

      <SectionContainer
        label="To'lov va ta'minotchi ma'lumotlari"
        containerClassName="!p-3"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <ContainerCard>
            <Typography variant="caption" tone="muted">
              Ta'minotchi
            </Typography>
            <Typography as="div" variant="label" tone="title" className="mt-1">
              {controller.supplierName}
            </Typography>
          </ContainerCard>
          <ContainerCard>
            <Typography variant="caption" tone="muted">
              To'lov turi
            </Typography>
            <Typography as="div" variant="label" tone="title" className="mt-1">
              {supplierReturnPaymentTypeLabel(controller.detail.paymentType)}
            </Typography>
          </ContainerCard>
        </div>
      </SectionContainer>
    </>
  );
}
