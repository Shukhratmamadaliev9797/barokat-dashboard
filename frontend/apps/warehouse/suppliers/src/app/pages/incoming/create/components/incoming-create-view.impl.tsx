import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  InventoryProductSearchModal,
  SupplierSearchModal,
  ToastContainer,
} from '@frontend-nx2/ui';
import { useIncomingCreateController } from '../hooks/use-incoming-create-controller';
import { IncomingCreateGeneralInfoSection } from './incoming-create-general-info-section';
import { IncomingCreateNotesSection } from './incoming-create-notes-section';
import { IncomingCreatePageHeader } from './incoming-create-page-header';
import { IncomingCreatePaymentSupplierSection } from './incoming-create-payment-supplier-section';
import { IncomingCreateProductConfirmModal } from './incoming-create-product-confirm-modal';
import { IncomingCreateProductsTable } from './incoming-create-products-table';
import { IncomingCreateSaveActions } from './incoming-create-save-actions';
import { IncomingCreateSupplierCreateModal } from './incoming-create-supplier-create-modal';

export function InventoryIncomingCreatePage() {
  const controller = useIncomingCreateController();

  if (controller.isEditMode && controller.loadingInitial) {
    return <GlobalLoadingState rows={2} />;
  }

  if (controller.loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(controller.loadError);
    if (isNetworkError) {
      return (
        <GlobalNetworkErrorState
          onRetry={controller.retryLoad}
          retryLabel="Qayta urinish"
        />
      );
    }
    return (
      <GlobalErrorState
        description={controller.loadError}
        onRetry={controller.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <>
      <ToastContainer />
      <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
        <IncomingCreatePageHeader
          isEditMode={controller.isEditMode}
          onOpenSuppliers={() => (window.location.href = '/suppliers')}
          onOpenIncomingList={() => (window.location.href = '/suppliers/incoming')}
          onBack={controller.onBack}
        />

        <IncomingCreateGeneralInfoSection
          userLabel={controller.userLabel}
          createdAtLabel={controller.receivedAt}
          currency={controller.currency}
          usdRate={controller.usdRate}
          onCurrencyChange={controller.setCurrency}
          onUsdRateChange={controller.setUsdRate}
        />

        <IncomingCreatePaymentSupplierSection
          supplierName={controller.suppliers.supplierName}
          paymentAmount={controller.paymentAmount}
          dueDate={controller.dueDate}
          totalExtraCost={controller.extraCost}
          currency={controller.currency}
          onOpenSupplierSearch={controller.onSupplierSearchOpen}
          onOpenCreateSupplier={controller.onSupplierCreateOpen}
          onPaymentAmountChange={controller.onPaymentInput}
          onDueDateChange={controller.setDueDate}
          onTotalExtraCostChange={controller.onExtraCostInput}
        />

        <IncomingCreateProductsTable
          rows={controller.rows.rows}
          currency={controller.currency}
          showRequiredError={controller.showLinesError}
          createdAtValue={controller.receivedAt}
          totalQuantity={controller.rows.totals.totalQuantity}
          supplierTotal={controller.rows.totals.supplierTotal}
          incomingTotal={controller.rows.totals.incomingTotal}
          paymentTotal={controller.paymentNumeric}
          debtTotal={controller.debtTotal}
          formatAmountLabel={(value, currency) => `${value.toFixed(currency === 'USD' ? 2 : 0)} ${currency}`}
          onAddRow={controller.rows.addRow}
          onDeleteRow={controller.rows.removeRow}
          onPatchRow={controller.rows.patchRow}
          onOpenProductSearch={controller.openProductSearch}
          normalizeQuantity={controller.normalizeQuantity}
          normalizeMoney={controller.normalizeMoney}
          makeBatchPlaceholder={controller.makeBatchPlaceholder}
        />

        <IncomingCreateNotesSection value={controller.notes} onChange={controller.setNotes} />

        <IncomingCreateSaveActions
          isSaving={controller.submit.isSaving}
          onCancel={() => (window.location.href = '/suppliers/incoming')}
          onSave={controller.onSave}
        />
      </form>

      <SupplierSearchModal
        isOpen={controller.suppliers.searchOpen}
        query={controller.suppliers.searchQuery}
        mode={controller.suppliers.searchMode}
        status={controller.suppliers.status}
        items={controller.suppliers.filteredSuppliers}
        selectedId={controller.suppliers.supplierId ?? null}
        onQueryChange={controller.suppliers.setSearchQuery}
        onModeChange={(value) => controller.suppliers.setSearchMode(value as 'name' | 'phone')}
        onClose={() => controller.suppliers.setSearchOpen(false)}
        onSelect={(item) => {
          controller.suppliers.setSupplierName(item.name);
          controller.suppliers.setSupplierId(item.id);
          controller.suppliers.setSearchOpen(false);
        }}
      />

      <InventoryProductSearchModal
        open={Boolean(controller.productSearch.selection)}
        query={controller.productSearch.query}
        mode={controller.productSearch.selection?.field === 'barcode' ? 'qrcode' : 'name'}
        status={controller.productSearch.isLoading ? 'loading' : 'success'}
        items={controller.productSearch.items as any[]}
        onQueryChange={controller.productSearch.setQuery}
        onModeChange={(value) =>
          controller.productSearch.setSelection((prev) =>
            prev ? { ...prev, field: value === 'name' ? 'title' : 'barcode' } : prev,
          )
        }
        onClose={() => {
          controller.productSearch.setSelection(null);
          controller.productSearch.setQuery('');
          controller.productSearch.setOffset(0);
        }}
        onSelect={controller.selectProductFromSearch}
        hasMore={controller.productSearch.hasMore}
        onReachEnd={() => controller.productSearch.setOffset((prev) => prev + 50)}
      />

      <IncomingCreateProductConfirmModal
        isOpen={Boolean(controller.pendingProduct)}
        item={controller.pendingProduct?.item ?? null}
        details={controller.productDetails.details}
        history={controller.productDetails.history}
        isLoading={controller.productDetails.isLoading}
        onClose={controller.closeProductConfirm}
        onConfirm={controller.confirmProductSelection}
      />

      <IncomingCreateSupplierCreateModal
        isOpen={controller.suppliers.createOpen}
        isSaving={controller.suppliers.isCreating}
        form={controller.suppliers.draft}
        onClose={() => controller.suppliers.setCreateOpen(false)}
        onSubmit={() => void controller.suppliers.createSupplier()}
        onNameChange={(value) => controller.suppliers.setDraft((prev) => ({ ...prev, name: value }))}
        onTelephoneChange={(value) => controller.onSupplierCreatePhoneChange('telephone', value)}
        onTelephone2Change={(value) => controller.onSupplierCreatePhoneChange('telephone2', value)}
        onTermChange={(value) => controller.suppliers.setDraft((prev) => ({ ...prev, term: value }))}
        onAddressChange={(value) => controller.suppliers.setDraft((prev) => ({ ...prev, address: value }))}
      />
    </>
  );
}
