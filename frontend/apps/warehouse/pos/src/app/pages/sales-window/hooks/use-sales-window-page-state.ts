import { useMemo } from 'react';
import { useSalesWindowPageStatePrimary } from './use-sales-window-page-state-primary';
import { useSalesWindowPageStateSecondary } from './use-sales-window-page-state-secondary';

export function useSalesWindowPageState() {
  const primary = useSalesWindowPageStatePrimary();
  const secondary = useSalesWindowPageStateSecondary();

  const isAnyModalOpen = useMemo(
    () =>
      primary.isArchiveListModalOpen ||
      primary.isRecentSalesModalOpen ||
      primary.isSearchModalOpen ||
      primary.isProductModalOpen ||
      primary.isDiscountModalOpen ||
      primary.isPartyModalOpen ||
      primary.isSupplierPaymentModalOpen ||
      primary.isCustomerPaymentModalOpen ||
      primary.isClearConfirmModalOpen ||
      secondary.receiptPreview.isOpen,
    [
      primary.isArchiveListModalOpen,
      primary.isRecentSalesModalOpen,
      primary.isSearchModalOpen,
      primary.isProductModalOpen,
      primary.isDiscountModalOpen,
      primary.isPartyModalOpen,
      primary.isSupplierPaymentModalOpen,
      primary.isCustomerPaymentModalOpen,
      primary.isClearConfirmModalOpen,
      secondary.receiptPreview.isOpen,
    ],
  );

  return {
    ...primary,
    ...secondary,
    isAnyModalOpen,
  };
}

export type SalesWindowPageState = ReturnType<typeof useSalesWindowPageState>;
