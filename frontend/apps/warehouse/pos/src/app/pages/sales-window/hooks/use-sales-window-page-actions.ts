import type { NavigateFunction } from 'react-router-dom';
import { useSalesWindowActionDisplay } from './use-sales-window-action-display';
import { useSalesWindowSalePayload } from './use-sales-window-sale-payload';
import { useSalesWindowReceiptPreview } from './use-sales-window-receipt-preview';
import { useSalesWindowArchiveActions } from './use-sales-window-archive-actions';
import { useSalesWindowActionClick } from './use-sales-window-action-click';
import { useSalesWindowFinishActions } from './use-sales-window-finish-actions';
import { useSalesWindowActionGroups } from './use-sales-window-action-groups';
import { mapSaleDocumentLineToRow } from '../utils';
import type { SaleDocumentListItemResponse, SaleDocumentResponse } from '../types';
import type { SalesWindowPageState } from './use-sales-window-page-state';
import type { useSalesWindowPageFlow } from './use-sales-window-page-flow';

type FlowResult = ReturnType<typeof useSalesWindowPageFlow>;

type Args = {
  state: SalesWindowPageState;
  navigate: NavigateFunction;
  flow: FlowResult;
};

function formatRecentSaleParty(
  item: Pick<SaleDocumentListItemResponse, 'partyType' | 'partyId'>,
  customerNames: Record<number, string>,
): string {
  if (item.partyType !== 'customer') return '-';
  const customerId = Number(item.partyId ?? 0);
  if (!Number.isInteger(customerId) || customerId <= 0) return '-';
  return String(customerNames[customerId] ?? '').trim() || '-';
}

function formatRecentSaleSeller(
  item: Pick<SaleDocumentListItemResponse, 'sellerId'>,
  selectedSeller: SalesWindowPageState['selectedSeller'],
): string {
  if (!item.sellerId) return '-';
  if (selectedSeller?.id === item.sellerId) return selectedSeller.displayName;
  return `Sotuvchi #${item.sellerId}`;
}

export function useSalesWindowPageActions({ state, navigate, flow }: Args) {
  const actionDisplay = useSalesWindowActionDisplay({
    currencyMode: state.currencyMode,
    selectedParty: state.selectedParty,
    rows: state.rows,
    checkMode: state.checkMode,
    paymentMode: state.paymentMode,
    isRecentSalesModalOpen: state.isRecentSalesModalOpen,
    isCustomerPaymentModalOpen: state.isCustomerPaymentModalOpen,
  });

  const salePayload = useSalesWindowSalePayload({
    rows: state.rows,
    contextData: state.contextData,
    currencyMode: state.currencyMode,
    checkMode: state.checkMode,
    selectedParty: state.selectedParty,
    paymentMode: state.paymentMode,
    selectedSeller: state.selectedSeller,
    noteText: state.noteText,
    partyDueDateInput: state.partyDueDateInput,
    partyPaymentAmountInput: state.partyPaymentAmountInput,
    totalAfterDiscount: flow.calc.totalAfterDiscount,
    resolvedAppliedDiscountAmount: flow.calc.resolvedAppliedDiscount.amount,
    setBanner: state.setBanner,
    setRows: state.setRows,
    setRecommendations: state.setRecommendations,
    setSearch: state.setSearch,
    setAppliedDiscount: state.setAppliedDiscount,
    setNoteText: state.setNoteText,
    setPartyPaymentAmountInput: state.setPartyPaymentAmountInput,
    setPartyDueDateInput: state.setPartyDueDateInput,
    setReturnSourceSale: state.setReturnSourceSale,
  });

  const receiptPreview = useSalesWindowReceiptPreview({
    receiptTemplate: state.receiptTemplate,
    setReceiptTemplate: state.setReceiptTemplate,
    setReceiptPreview: state.setReceiptPreview,
  });

  const mapArchivedLineToRow = (
    line: NonNullable<SaleDocumentResponse['lines']>[number],
  ) => mapSaleDocumentLineToRow(line);

  const archiveActions = useSalesWindowArchiveActions({
    isSavingSale: state.isSavingSale,
    isArchiveActionLoading: state.isArchiveActionLoading,
    setIsArchiveActionLoading: state.setIsArchiveActionLoading,
    setBanner: state.setBanner,
    buildSaleDocumentPayload: salePayload.buildSaleDocumentPayload,
    noteText: state.noteText,
    setLastArchivedSale: state.setLastArchivedSale,
    resetCart: salePayload.resetCart,
    setCheckMode: state.setCheckMode,
    setPaymentMode: state.setPaymentMode,
    mapArchivedLineToRow,
    clearReturnMode: salePayload.clearReturnMode,
    setSearch: state.setSearch,
    setRecommendations: state.setRecommendations,
    setAppliedDiscount: state.setAppliedDiscount,
    setRows: state.setRows,
    setIsArchiveListModalOpen: state.setIsArchiveListModalOpen,
  });

  const resolveActionClick = useSalesWindowActionClick({
    returnSourceSale: state.returnSourceSale,
    setBanner: state.setBanner,
    setPartyQuery: state.setPartyQuery,
    setPartyTab: state.setPartyTab,
    setIsPartyModalOpen: state.setIsPartyModalOpen,
    openDiscountModal: flow.modals.openDiscountModal,
    setIsSupplierPaymentModalOpen: state.setIsSupplierPaymentModalOpen,
    setIsCustomerPaymentModalOpen: state.setIsCustomerPaymentModalOpen,
    currencyMode: state.currencyMode,
    contextData: state.contextData,
    setRows: state.setRows,
    setAppliedDiscount: state.setAppliedDiscount,
    discountModeDraft: state.discountModeDraft,
    setDiscountValueDraft: state.setDiscountValueDraft,
    setProductPriceDraft: state.setProductPriceDraft,
    setCurrencyMode: state.setCurrencyMode,
    setCheckMode: state.setCheckMode,
    setPaymentMode: state.setPaymentMode,
    openClearConfirmModal: () => state.setIsClearConfirmModalOpen(true),
    rows: state.rows,
    handleArchiveSale: archiveActions.handleArchiveSale,
    openArchiveListModal: flow.modals.openArchiveListModal,
    openRecentSalesModal: flow.modals.openRecentSalesModal,
    buildReceiptFromRows: receiptPreview.buildReceiptFromRows,
    resolvedAppliedDiscountAmount: flow.calc.resolvedAppliedDiscount.amount,
    totalAfterDiscount: flow.calc.totalAfterDiscount,
    openReceiptPreviewModal: receiptPreview.openReceiptPreviewModal,
    selectedSeller: state.selectedSeller,
    selectedParty: state.selectedParty,
  });

  const finishActions = useSalesWindowFinishActions({
    isSavingSale: state.isSavingSale,
    isArchiveActionLoading: state.isArchiveActionLoading,
    returnSourceSale: state.returnSourceSale,
    rows: state.rows,
    noteText: state.noteText,
    currencyMode: state.currencyMode,
    selectedSeller: state.selectedSeller,
    selectedParty: state.selectedParty,
    totalAfterDiscount: flow.calc.totalAfterDiscount,
    editingSaleId: state.editingSaleId,
    navigate,
    setBanner: state.setBanner,
    setIsSavingSale: state.setIsSavingSale,
    setCheckMode: state.setCheckMode,
    setPaymentMode: state.setPaymentMode,
    setAppliedDiscount: state.setAppliedDiscount,
    setEditingSaleId: state.setEditingSaleId,
    resetCart: salePayload.resetCart,
    checkMode: state.checkMode,
    buildSaleDocumentPayload: salePayload.buildSaleDocumentPayload,
    openReceiptPreviewModal: receiptPreview.openReceiptPreviewModal,
    buildReceiptLinesFromSale: receiptPreview.buildReceiptLinesFromSale,
    saveReceiptToHistoryCache: receiptPreview.saveReceiptToHistoryCache,
  });

  const isReturnMode = Boolean(state.returnSourceSale);
  const confirmClearCart = () => {
    state.setIsClearConfirmModalOpen(false);
    salePayload.resetCart();
    state.setBanner(null);
  };
  const cancelReturnSale = () => {
    salePayload.resetCart();
    state.setCheckMode(null);
    state.setPaymentMode(null);
    state.setBanner({ tone: 'info', text: 'Qaytarish rejimi bekor qilindi.' });
  };

  const actionGroups = useSalesWindowActionGroups({
    isSavingSale: state.isSavingSale,
    isArchiveActionLoading: state.isArchiveActionLoading,
    isReturnMode,
  });

  return {
    actionDisplay,
    salePayload,
    receiptPreview,
    archiveActions,
    resolveActionClick,
    finishActions,
    isReturnMode,
    confirmClearCart,
    cancelReturnSale,
    actionGroups,
    formatRecentSaleParty: (
      item: Pick<SaleDocumentListItemResponse, 'partyType' | 'partyId'>,
    ) => formatRecentSaleParty(item, state.recentSaleCustomerNames),
    formatRecentSaleSeller: (
      item: Pick<SaleDocumentListItemResponse, 'sellerId'>,
    ) => formatRecentSaleSeller(item, state.selectedSeller),
  };
}
