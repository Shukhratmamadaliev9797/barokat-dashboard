import { BackButton, Button, PageHeader } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import type { SupplierDetailController } from '../types';

type Props = {
  controller: SupplierDetailController;
};

export function SupplierDetailHeader({ controller }: Props) {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader
        title={t('app.suppliers.detailTitle')}
        description="Ta'minotchi ma'lumotlari va balans holati."
        breadcrumbItems={[
          { label: "Ta'minotchilar", onClick: () => controller.navigate(controller.suppliersPath) },
          { label: t('app.suppliers.detailTitle') },
        ]}
        action={<BackButton onClick={() => controller.navigate(controller.suppliersPath)} />}
      />
      <div className="flex flex-wrap items-center justify-end gap-2">
        <Button label="Tahrirlash" tone="neutralMono" size="sm" icon={editIcon} onClick={() => controller.navigate(`/suppliers/${controller.supplierId}/edit`)} />
        <Button label="O'chirish" tone="neutralMono" size="sm" icon={deleteIcon} onClick={() => void controller.requestHardDelete()} />
        <Button label="Akt-sverka" tone="neutralMono" size="sm" icon={bookIcon} onClick={() => controller.navigate(`/suppliers/akt-sverka/${controller.supplierId}`)} />
        <Button
          label="Ta'minotchi to'lovi"
          tone="neutralMono"
          size="sm"
          icon={supplierPaymentInIcon}
          onClick={() => {
            controller.setPaymentDirection('DEBIT');
            controller.setIsPaymentModalOpen(true);
          }}
        />
        <Button
          label="Ta'minotchiga to'lov"
          tone="neutralMono"
          size="sm"
          icon={supplierPaymentOutIcon}
          onClick={() => {
            controller.setPaymentDirection('CREDIT');
            controller.setIsPaymentModalOpen(true);
          }}
        />
      </div>
    </>
  );
}

const editIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true" style={{ color: 'var(--color-primary)' }}>
    <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m16.5 3.5 4 4L7 21H3v-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const deleteIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true" style={{ color: 'var(--color-danger, #ef4444)' }}>
    <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 6V4h8v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const bookIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true" style={{ color: 'var(--color-blue-primary)' }}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16l4-2 4 2 4-2 4 2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 9h8M10 13h8M10 17h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const supplierPaymentInIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true" style={{ color: 'var(--color-green-primary)' }}>
    <path d="M12 19V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m7 12 5-5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 21h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const supplierPaymentOutIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true" style={{ color: 'var(--color-danger, #ef4444)' }}>
    <path d="M12 5v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m7 12 5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 21h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
