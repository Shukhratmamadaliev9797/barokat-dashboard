import { BackButton, PageHeader } from '@frontend-nx2/ui';
import type { SupplierReturnDetailController } from '../types';
import { resolveSupplierReturnStatusMeta } from '../utils';

type Props = {
  controller: SupplierReturnDetailController;
};

export function SupplierReturnDetailPageHeader({ controller }: Props) {
  const status = controller.detail
    ? resolveSupplierReturnStatusMeta(controller.detail.status)
    : resolveSupplierReturnStatusMeta('confirmed');

  return (
    <PageHeader
      title="Taminotchiga tovar qaytarish"
      description={
        controller.detail
          ? `Qaytarish hujjati tafsilotlari. Holat: ${status.label}.`
          : 'Qaytarish hujjati tafsilotlari.'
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
        { label: "Ta'minotchilar", onClick: () => controller.navigate(controller.suppliersPath) },
        { label: 'Qaytarishlar', onClick: () => controller.navigate(controller.returnsPath) },
        { label: controller.detail?.documentNumber || 'Tafsilot' },
      ]}
      action={
        <BackButton onClick={() => controller.navigate(controller.returnsPath)} />
      }
    />
  );
}
