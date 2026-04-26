import { SalesWindowShell } from './sales-window-shell';
import { SalesWindowPageUtilityModals } from './sales-window-page-utility-modals';
import { SalesWindowPageInputModals } from './sales-window-page-input-modals';
import type { SalesWindowPageController } from '../hooks/use-sales-window-page-controller';

type Props = {
  vm: SalesWindowPageController;
};

export function SalesWindowPageRender({ vm }: Props) {
  return (
    <>
      <SalesWindowShell
        banner={vm.s.banner}
        theme={vm.s.theme}
        onBack={() => vm.navigate(-1)}
        onToggleTheme={vm.calc.toggleTheme}
        onCancelReturn={vm.cancelReturnSale}
        liveTime={vm.calc.liveTime}
        sellerStatus={vm.s.sellerStatus}
        selectedSeller={vm.s.selectedSeller}
        selectedPartyName={vm.s.selectedParty?.name ?? null}
        usdRate={vm.s.contextData?.usdRate ? Number(vm.s.contextData.usdRate) : null}
        showDiscountBadge={Boolean(vm.s.appliedDiscount)}
        appliedDiscountPercent={vm.calc.resolvedAppliedDiscount.percent}
        appliedDiscountAmount={vm.calc.resolvedAppliedDiscount.amount}
        searchInputRef={vm.s.searchInputRef}
        onOpenSearchModal={vm.modals.openSearchModal}
        rows={vm.s.rows}
        isReturnMode={vm.isReturnMode}
        returnSourceSale={vm.s.returnSourceSale}
        changeQuantity={vm.calc.changeQuantity}
        setQuantityFromInput={vm.calc.setQuantityFromInput}
        removeRow={vm.calc.removeRow}
        totalItems={vm.calc.totalItems}
        totalQuantity={vm.calc.totalQuantity}
        currencyMode={vm.s.currencyMode}
        subtotal={vm.calc.subtotal}
        partyPaymentAmountInput={vm.s.partyPaymentAmountInput}
        setPartyPaymentAmountInput={vm.s.setPartyPaymentAmountInput}
        partyDueDateInput={vm.s.partyDueDateInput}
        setPartyDueDateInput={vm.s.setPartyDueDateInput}
        resolvedPartyDebtAmount={vm.salePayload.resolvedPartyDebtAmount}
        resolvedAmountToPay={vm.salePayload.resolvedAmountToPay}
        isSavingSale={vm.s.isSavingSale}
        isArchiveActionLoading={vm.s.isArchiveActionLoading}
        finishActionLabel={vm.actionGroups.finishActionLabel}
        onFinishSale={vm.finishActions.handleFinishSale}
        formatMoney={vm.calc.formatMoney}
        formatCurrency={vm.calc.formatCurrency}
        mainActions={vm.actionGroups.mainActions}
        paymentActions={vm.actionGroups.paymentActions}
        noteText={vm.s.noteText}
        setNoteText={vm.s.setNoteText}
        applyNumpadAction={vm.calc.applyNumpadAction}
        resolveActionLabel={vm.actionDisplay.resolveActionLabel}
        resolveActionIcon={vm.actionDisplay.resolveActionIcon}
        resolveActionActive={vm.actionDisplay.resolveActionActive}
        isActionDisabled={vm.actionGroups.isActionDisabled}
        resolveActionClick={vm.resolveActionClick}
      />
      <SalesWindowPageUtilityModals
        isSupplierPaymentModalOpen={vm.s.isSupplierPaymentModalOpen}
        isCustomerPaymentModalOpen={vm.s.isCustomerPaymentModalOpen}
        selectedSeller={vm.s.selectedSeller}
        setBanner={vm.s.setBanner}
        onCloseSupplierPaymentModal={() => vm.s.setIsSupplierPaymentModalOpen(false)}
        onCloseCustomerPaymentModal={() => vm.s.setIsCustomerPaymentModalOpen(false)}
        receiptPreview={vm.s.receiptPreview}
        setReceiptPreview={vm.s.setReceiptPreview}
        receiptTemplate={vm.s.receiptTemplate}
        isArchiveListModalOpen={vm.s.isArchiveListModalOpen}
        onCloseArchiveListModal={vm.modals.closeArchiveListModal}
        archiveListStatus={vm.s.archiveListStatus}
        archivedSales={vm.s.archivedSales}
        archivedSaleDetails={vm.s.archivedSaleDetails}
        lastArchivedSale={vm.s.lastArchivedSale}
        isArchiveActionLoading={vm.s.isArchiveActionLoading}
        formatCurrency={vm.calc.formatCurrency}
        normalizeCurrency={vm.normalizeCurrency}
        onUnarchiveSale={(target) => {
          void vm.archiveActions.handleUnarchiveSale(target);
        }}
        mapArchivedSaleLines={vm.mapArchivedSaleLines}
        buildArchiveCardTitle={vm.buildArchiveCardTitle}
        isRecentSalesModalOpen={vm.s.isRecentSalesModalOpen}
        onCloseRecentSalesModal={vm.modals.closeRecentSalesModal}
        recentSalesStatus={vm.s.recentSalesStatus}
        recentSales={vm.s.recentSales}
        formatRecentSaleCreatedAt={vm.formatRecentSaleCreatedAt}
        getSaleProductsCount={vm.getSaleProductsCount}
        formatRecentSaleParty={vm.formatRecentSaleParty}
        formatRecentSaleSeller={vm.formatRecentSaleSeller}
        onOpenRecentSale={(sale) => {
          vm.modals.closeRecentSalesModal();
          void vm.navigate(`/pos/sales-history/${sale.id}`);
        }}
        isClearConfirmModalOpen={vm.s.isClearConfirmModalOpen}
        onCloseClearConfirmModal={() => vm.s.setIsClearConfirmModalOpen(false)}
        onConfirmClearCart={vm.confirmClearCart}
      />
      <SalesWindowPageInputModals
        isSearchModalOpen={vm.s.isSearchModalOpen}
        search={vm.s.search}
        searchMode={vm.s.searchMode}
        uiSearchStatus={vm.calc.uiSearchStatus}
        searchModalItems={vm.calc.searchModalItems}
        searchHasMore={vm.s.searchHasMore}
        setSearch={vm.s.setSearch}
        setSearchMode={vm.s.setSearchMode}
        loadMoreSearchResults={vm.calc.loadMoreSearchResults}
        closeSearchModal={vm.modals.closeSearchModal}
        openProductPickerModal={vm.modals.openProductPickerModal}
        isProductModalOpen={vm.s.isProductModalOpen}
        selectedProduct={vm.s.selectedProduct}
        selectedProductAvailableStock={vm.calc.selectedProductAvailableStock}
        productPriceMode={vm.s.productPriceMode}
        productPriceDraft={vm.s.productPriceDraft}
        productQuantityDraft={vm.s.productQuantityDraft}
        parsedProductPriceDraft={vm.calc.parsedProductPriceDraft}
        sanitizedProductQuantityDraft={vm.calc.sanitizedProductQuantityDraft}
        productModalLineTotal={vm.calc.productModalLineTotal}
        productModalError={vm.s.productModalError}
        formatCurrency={vm.calc.formatCurrency}
        closeProductPickerModal={vm.modals.closeProductPickerModal}
        saveSelectedProductToTable={vm.calc.saveSelectedProductToTable}
        setProductPriceMode={vm.s.setProductPriceMode}
        setProductPriceDraft={vm.s.setProductPriceDraft}
        setProductQuantityDraft={vm.s.setProductQuantityDraft}
        setProductModalError={vm.s.setProductModalError}
        isDiscountModalOpen={vm.s.isDiscountModalOpen}
        currencyMode={vm.s.currencyMode}
        discountModeDraft={vm.s.discountModeDraft}
        discountValueDraft={vm.s.discountValueDraft}
        subtotal={vm.calc.subtotal}
        draftResolved={vm.calc.draftResolved}
        closeDiscountModal={vm.modals.closeDiscountModal}
        saveDiscount={vm.modals.saveDiscount}
        setDiscountModeDraft={vm.s.setDiscountModeDraft}
        setDiscountValueDraft={vm.s.setDiscountValueDraft}
        isPartyModalOpen={vm.s.isPartyModalOpen}
        partyTab={vm.s.partyTab}
        partyQuery={vm.s.partyQuery}
        partyStatus={vm.s.partyStatus}
        isPartySearchPending={vm.s.isPartySearchPending}
        partyOptions={vm.s.partyOptions}
        selectedParty={vm.s.selectedParty}
        setIsPartyModalOpen={vm.s.setIsPartyModalOpen}
        setPartyTab={vm.s.setPartyTab}
        setPartyQuery={vm.s.setPartyQuery}
        setSelectedParty={vm.s.setSelectedParty}
      />
    </>
  );
}
