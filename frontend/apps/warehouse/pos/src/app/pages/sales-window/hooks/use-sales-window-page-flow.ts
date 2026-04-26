import type { NavigateFunction } from 'react-router-dom';
import { useSalesWindowUiEffects } from './use-sales-window-ui-effects';
import { useSalesWindowEditingEffects } from './use-sales-window-editing-effects';
import { useSalesWindowPartyEffects } from './use-sales-window-party-effects';
import { useSalesWindowCalculations } from './use-sales-window-calculations';
import { useSalesWindowArchiveListEffects } from './use-sales-window-archive-list-effects';
import { useSalesWindowArchiveDetailsEffect } from './use-sales-window-archive-details-effect';
import { useSalesWindowModalControls } from './use-sales-window-modal-controls';
import { useSalesWindowReturnSaleHandler } from './use-sales-window-return-sale-handler';
import { useSalesWindowReturnQueryEffect } from './use-sales-window-return-query-effect';
import type { SalesWindowPageState } from './use-sales-window-page-state';

type Args = {
  state: SalesWindowPageState;
  navigate: NavigateFunction;
  locationSearch: string;
};

export function useSalesWindowPageFlow({ state, navigate, locationSearch }: Args) {
  useSalesWindowUiEffects({
    lastArchivedSale: state.lastArchivedSale,
    selectedPartyId: state.selectedParty?.id,
    setPartyPaymentAmountInput: state.setPartyPaymentAmountInput,
    setPartyDueDateInput: state.setPartyDueDateInput,
    setNow: state.setNow,
    setTheme: state.setTheme,
    isAnyModalOpen: state.isAnyModalOpen,
    searchInputRef: state.searchInputRef,
    lastFocusedEditableFieldRef: state.lastFocusedEditableFieldRef,
    setContextData: state.setContextData,
    setBanner: state.setBanner,
    setReceiptTemplate: state.setReceiptTemplate,
  });

  useSalesWindowEditingEffects({
    locationSearch,
    setEditingSaleId: state.setEditingSaleId,
    setBanner: state.setBanner,
    setRows: state.setRows,
    setNoteText: state.setNoteText,
    setPartyDueDateInput: state.setPartyDueDateInput,
    setCheckMode: state.setCheckMode,
    setPaymentMode: state.setPaymentMode,
    setCurrencyMode: state.setCurrencyMode,
    setSelectedParty: state.setSelectedParty,
    setSelectedSeller: state.setSelectedSeller,
    setSellerStatus: state.setSellerStatus,
  });

  useSalesWindowPartyEffects({
    isPartyModalOpen: state.isPartyModalOpen,
    partyQuery: state.partyQuery,
    partyTab: state.partyTab,
    latestPartyRequestRef: state.latestPartyRequestRef,
    setPartyOptions: state.setPartyOptions,
    setIsPartySearchPending: state.setIsPartySearchPending,
    setPartyStatus: state.setPartyStatus,
    setBanner: state.setBanner,
  });

  const calc = useSalesWindowCalculations({
    now: state.now,
    theme: state.theme,
    setTheme: state.setTheme,
    currencyMode: state.currencyMode,
    rows: state.rows,
    appliedDiscount: state.appliedDiscount,
    selectedProduct: state.selectedProduct,
    productPriceDraft: state.productPriceDraft,
    productQuantityDraft: state.productQuantityDraft,
    setRows: state.setRows,
    setSearch: state.setSearch,
    setRecommendations: state.setRecommendations,
    setProductModalError: state.setProductModalError,
    setIsProductModalOpen: state.setIsProductModalOpen,
    setSelectedProduct: state.setSelectedProduct,
    lastFocusedEditableFieldRef: state.lastFocusedEditableFieldRef,
    returnSourceSale: state.returnSourceSale,
    discountModeDraft: state.discountModeDraft,
    discountValueDraft: state.discountValueDraft,
    search: state.search,
    searchMode: state.searchMode,
    recommendations: state.recommendations,
    searchStatus: state.searchStatus,
    searchHasMore: state.searchHasMore,
    latestSearchRequestRef: state.latestSearchRequestRef,
    partyPaymentAmountInput: state.partyPaymentAmountInput,
    setPartyPaymentAmountInput: state.setPartyPaymentAmountInput,
    isSearchModalOpen: state.isSearchModalOpen,
    setSearchStatus: state.setSearchStatus,
    setSearchHasMore: state.setSearchHasMore,
  });

  useSalesWindowArchiveListEffects({
    isArchiveListModalOpen: state.isArchiveListModalOpen,
    isRecentSalesModalOpen: state.isRecentSalesModalOpen,
    recentSales: state.recentSales,
    recentSaleCustomerNames: state.recentSaleCustomerNames,
    setArchiveListStatus: state.setArchiveListStatus,
    setArchivedSales: state.setArchivedSales,
    setRecentSalesStatus: state.setRecentSalesStatus,
    setRecentSales: state.setRecentSales,
    setRecentSaleCustomerNames: state.setRecentSaleCustomerNames,
    setBanner: state.setBanner,
  });

  useSalesWindowArchiveDetailsEffect({
    isArchiveListModalOpen: state.isArchiveListModalOpen,
    archivedSales: state.archivedSales,
    archivedSaleDetails: state.archivedSaleDetails,
    setArchivedSaleDetails: state.setArchivedSaleDetails,
  });

  const modals = useSalesWindowModalControls({
    appliedDiscount: state.appliedDiscount,
    discountModeDraft: state.discountModeDraft,
    discountValueDraft: state.discountValueDraft,
    draftParsedValue: calc.draftParsedValue,
    returnSourceSale: state.returnSourceSale,
    setBanner: state.setBanner,
    setDiscountModeDraft: state.setDiscountModeDraft,
    setDiscountValueDraft: state.setDiscountValueDraft,
    setAppliedDiscount: state.setAppliedDiscount,
    setIsDiscountModalOpen: state.setIsDiscountModalOpen,
    setSelectedProduct: state.setSelectedProduct,
    setProductPriceMode: state.setProductPriceMode,
    setProductPriceDraft: state.setProductPriceDraft,
    setProductQuantityDraft: state.setProductQuantityDraft,
    setProductModalError: state.setProductModalError,
    setIsSearchModalOpen: state.setIsSearchModalOpen,
    setIsProductModalOpen: state.setIsProductModalOpen,
    setArchivedSaleDetails: state.setArchivedSaleDetails,
    setIsArchiveListModalOpen: state.setIsArchiveListModalOpen,
    setIsRecentSalesModalOpen: state.setIsRecentSalesModalOpen,
    setSelectedRecentSale: state.setSelectedRecentSale,
    setSelectedRecentSaleDetails: state.setSelectedRecentSaleDetails,
    setIsRecentSaleDetailsModalOpen: state.setIsRecentSaleDetailsModalOpen,
  });

  const handleReturnSale = useSalesWindowReturnSaleHandler({
    isReturningSale: state.isReturningSale,
    setIsReturningSale: state.setIsReturningSale,
    setBanner: state.setBanner,
    setRows: state.setRows,
    setCurrencyMode: state.setCurrencyMode,
    setSelectedParty: () => state.setSelectedParty(null),
    setCheckMode: state.setCheckMode,
    setPaymentMode: state.setPaymentMode,
    setAppliedDiscount: state.setAppliedDiscount,
    setPartyPaymentAmountInput: state.setPartyPaymentAmountInput,
    setPartyDueDateInput: state.setPartyDueDateInput,
    setReturnSourceSale: state.setReturnSourceSale,
    closeRecentSaleDetailsModal: modals.closeRecentSaleDetailsModal,
  });

  useSalesWindowReturnQueryEffect({
    locationSearch,
    navigate,
    processedReturnSaleQueryRef: state.processedReturnSaleQueryRef,
    handleReturnSale,
  });

  return {
    calc,
    modals,
    handleReturnSale,
  };
}
