import { ModalLayout, SupplierSearchModal } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import type {
  SupplierItem,
  SupplierPaymentListItem,
} from '../../suppliers/services/suppliers.api';
import { useSupplierPaymentCreateController } from '../hooks';
import type {
  SupplierPaymentsDirection,
  SupplierPaymentsTextKeyPrefix,
} from '../types';
import { SupplierPaymentCreateForm } from './create-form';

type Props = {
  isOpen: boolean;
  apiBase: string;
  suppliers: SupplierItem[];
  currentUser?: unknown;
  modalTitleKey?: string;
  textKeyPrefix?: SupplierPaymentsTextKeyPrefix;
  transactionDirection?: SupplierPaymentsDirection;
  presetSupplierId?: number;
  lockSupplier?: boolean;
  editingPaymentRow?: SupplierPaymentListItem | null;
  onClose: () => void;
  onCreated: (item: SupplierPaymentListItem) => void;
};

export function SupplierPaymentCreateModal({
  isOpen,
  apiBase,
  suppliers,
  currentUser,
  modalTitleKey = 'app.suppliers.paymentPage.modalTitle',
  textKeyPrefix = 'app.suppliers.paymentPage',
  transactionDirection = 'DEBIT',
  presetSupplierId,
  lockSupplier,
  editingPaymentRow,
  onClose,
  onCreated,
}: Props) {
  const { t } = useTranslation();
  const controller = useSupplierPaymentCreateController({
    isOpen,
    apiBase,
    suppliers,
    currentUser,
    textKeyPrefix,
    transactionDirection,
    presetSupplierId,
    lockSupplier,
    editingPaymentRow,
    onClose,
    onCreated,
  });

  return (
    <>
      <ModalLayout
        isOpen={isOpen}
        onClose={onClose}
        title={editingPaymentRow ? "To'lovni tahrirlash" : t(modalTitleKey)}
        width="50vw"
      >
        <SupplierPaymentCreateForm
          infoItems={controller.infoItems}
          labels={{
            supplierLabel: t(`${controller.textKeyPrefix}.form.supplier`),
            supplierPlaceholder: t(
              `${controller.textKeyPrefix}.form.selectSupplier`,
            ),
            paymentTypeLabel: t(`${controller.textKeyPrefix}.form.paymentType`),
            amountLabel: t(`${controller.textKeyPrefix}.form.amount`),
            noteLabel: t(`${controller.textKeyPrefix}.form.note`),
            cancelLabel: t('common.cancel'),
            saveLabel: t('common.save'),
          }}
          supplierName={controller.selectedSupplierName}
          disableSupplierSelect={Boolean(controller.lockSupplier)}
          paymentType={controller.amounts.paymentType}
          amount={controller.amounts.amount}
          note={controller.amounts.note}
          balanceCards={controller.amounts.balanceCards}
          remainCards={controller.amounts.remainCards}
          onSupplierClick={controller.openSupplierSearch}
          onPaymentTypeChange={controller.amounts.onPaymentTypeChange}
          onAmountChange={controller.amounts.onAmountChange}
          onNoteChange={controller.amounts.onNoteChange}
          onCancel={onClose}
          onSave={() => void controller.savePayment()}
        />
      </ModalLayout>

      <SupplierSearchModal
        isOpen={controller.supplierSearchOpen}
        query={controller.supplierSearchQuery}
        mode={controller.supplierSearchMode}
        status="success"
        items={controller.filteredSupplierItems}
        selectedId={controller.selectedSupplierId || null}
        onQueryChange={controller.setSupplierSearchQuery}
        onModeChange={controller.setSupplierSearchMode}
        onClose={() => controller.setSupplierSearchOpen(false)}
        onSelect={(item) => controller.selectSupplier(item.id)}
      />
    </>
  );
}
