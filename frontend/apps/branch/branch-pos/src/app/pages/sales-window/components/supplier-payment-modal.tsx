import { SupplierPaymentModalForm } from './supplier-payment-modal-form';
import { useSupplierPaymentModalController } from '../hooks/use-supplier-payment-modal-controller';

type Props = {
  isOpen: boolean;
  currentUserName: string;
  onClose: () => void;
  onSaved?: () => void;
};

export function SupplierPaymentModal({
  isOpen,
  currentUserName,
  onClose,
  onSaved,
}: Props) {
  const controller = useSupplierPaymentModalController({
    isOpen,
    currentUserName,
    onClose,
    onSaved,
  });

  return (
    <SupplierPaymentModalForm
      isOpen={isOpen}
      onClose={onClose}
      loading={controller.loading}
      saving={controller.saving}
      infoItems={controller.infoItems}
      selectedSupplierName={controller.selectedSupplier?.name ?? ''}
      paymentType={controller.paymentType}
      amount={controller.amount}
      note={controller.note}
      balanceCards={controller.balanceCards}
      remainCards={controller.remainCards}
      searchOpen={controller.searchOpen}
      searchQuery={controller.searchQuery}
      searchMode={controller.searchMode}
      searchStatus={controller.searchStatus}
      filteredSupplierItems={controller.filteredSupplierItems}
      selectedSupplierId={controller.selectedSupplierId}
      setSearchOpen={controller.setSearchOpen}
      setSearchQuery={controller.setSearchQuery}
      setSearchMode={controller.setSearchMode}
      setSelectedSupplierId={controller.setSelectedSupplierId}
      setPaymentType={controller.setPaymentType}
      onAmountChange={controller.onAmountChange}
      setNote={controller.setNote}
      onSubmit={() => {
        void controller.submit();
      }}
    />
  );
}

