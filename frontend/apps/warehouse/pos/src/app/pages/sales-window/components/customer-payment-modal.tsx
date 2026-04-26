import { CustomerPaymentModalForm } from './customer-payment-modal-form';
import { useCustomerPaymentModalController } from '../hooks/use-customer-payment-modal-controller';

type Props = {
  isOpen: boolean;
  currentUserName: string;
  onClose: () => void;
  onSaved?: () => void;
};

export function CustomerPaymentModal({
  isOpen,
  currentUserName,
  onClose,
  onSaved,
}: Props) {
  const controller = useCustomerPaymentModalController({
    isOpen,
    currentUserName,
    onClose,
    onSaved,
  });

  return (
    <CustomerPaymentModalForm
      isOpen={isOpen}
      onClose={onClose}
      loading={controller.loading}
      saving={controller.saving}
      infoItems={controller.infoItems}
      selectedCustomerName={controller.selectedCustomer?.displayName ?? ''}
      paymentType={controller.paymentType}
      amount={controller.amount}
      note={controller.note}
      balanceCards={controller.balanceCards}
      remainCards={controller.remainCards}
      searchOpen={controller.searchOpen}
      searchQuery={controller.searchQuery}
      searchMode={controller.searchMode}
      searchStatus={controller.searchStatus}
      filteredClientItems={controller.filteredClientItems}
      selectedCustomerId={controller.selectedCustomerId}
      setSearchOpen={controller.setSearchOpen}
      setSearchQuery={controller.setSearchQuery}
      setSearchMode={controller.setSearchMode}
      setSelectedCustomerId={controller.setSelectedCustomerId}
      onPaymentTypeChange={controller.onPaymentTypeChange}
      onAmountChange={controller.onAmountChange}
      setNote={controller.setNote}
      onSubmit={() => {
        void controller.submit();
      }}
    />
  );
}
