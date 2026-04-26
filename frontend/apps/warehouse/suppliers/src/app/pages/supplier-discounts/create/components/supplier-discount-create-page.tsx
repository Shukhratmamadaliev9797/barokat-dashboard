import {
  DeleteIcon,
  EditIcon,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
} from '@frontend-nx2/ui';
import { SupplierDiscountCreateLinesSection } from './supplier-discount-create-lines-section';
import { SupplierDiscountCreateMetaSection } from './supplier-discount-create-meta-section';
import { SupplierDiscountCreateModals } from './supplier-discount-create-modals';
import { SupplierDiscountCreatePageHeader } from './supplier-discount-create-page-header';
import { SupplierDiscountCreateSelectionSection } from './supplier-discount-create-selection-section';
import { SupplierDiscountCreateSummarySection } from './supplier-discount-create-summary-section';
import { useSupplierDiscountCreateController } from '../hooks';

export function SupplierDiscountCreatePage() {
  const controller = useSupplierDiscountCreateController();

  if (controller.isEditMode && controller.loadingPrefill) {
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
    <section className="space-y-4">
      <SupplierDiscountCreatePageHeader
        isEditMode={controller.isEditMode}
        onOpenSuppliers={() => controller.navigate(controller.suppliersPath)}
        onOpenDiscounts={() => controller.navigate(controller.discountsPath)}
        onBack={() => controller.navigate(controller.discountsPath)}
      />
      <SupplierDiscountCreateMetaSection currentUserName={controller.currentUserName} />

      <SupplierDiscountCreateSelectionSection
        supplierId={controller.supplierId}
        selectedSupplierName={controller.selectedSupplierName}
        selectedIncomingDocumentNumber={controller.selectedIncoming?.documentNumber}
        loadingIncomings={controller.loadingIncomings}
        onOpenSupplierModal={controller.openSupplierModal}
        onOpenIncomingModal={controller.openIncomingModal}
      />

      <SupplierDiscountCreateLinesSection
        incomingLinesColumns={controller.incomingLinesColumns}
        discountedLinesColumns={controller.discountedLinesColumns}
        leftLines={controller.leftLines}
        rightLines={controller.rightLines}
        loadingLines={controller.loadingLines}
        incomingTotal={controller.incomingTotal}
        discountPercent={controller.discountPercent}
        discountedIncomingTotal={controller.discountedIncomingTotal}
        onDiscountPercentChange={controller.onDiscountPercentChange}
      />

      <SupplierDiscountCreateSummarySection
        oldTotal={controller.oldTotal}
        newTotal={controller.newTotal}
        difference={controller.difference}
      />

      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
        <IconOutlineButton
          type="button"
          label="Bekor qilish"
          size="sm"
          icon={<DeleteIcon size={16} />}
          iconColor="var(--color-red)"
          disabled={controller.submitting}
          onClick={() => controller.navigate(controller.discountsPath)}
        />
        <IconOutlineButton
          type="button"
          label={controller.submitting ? 'Saqlanmoqda...' : controller.isEditMode ? 'Yangilash' : 'Saqlash'}
          size="sm"
          icon={<EditIcon size={16} />}
          iconColor="var(--color-cyan-accent)"
          disabled={controller.submitting}
          onClick={controller.onSave}
        />
      </div>

      <SupplierDiscountCreateModals
        incomingModalOpen={controller.incomingModalOpen}
        incomingQuery={controller.incomingQuery}
        incomingDateFilter={controller.incomingDateFilter}
        loadingIncomings={controller.loadingIncomings}
        incomingSearchItems={controller.incomingSearchItems}
        incomingId={controller.incomingId}
        expandedIncomingId={controller.expandedIncomingId}
        incomingLinesLoadingId={controller.incomingLinesLoadingId}
        incomingLinesMap={controller.incomingLinesMap}
        onIncomingQueryChange={controller.setIncomingQuery}
        onIncomingDateFilterChange={controller.setIncomingDateFilter}
        onIncomingRowClick={(item) => controller.toggleIncomingDetails(item.id)}
        onIncomingClose={() => controller.setIncomingModalOpen(false)}
        onIncomingSelect={(item) => controller.selectIncoming(item.id)}
        supplierModalOpen={controller.supplierModalOpen}
        supplierQuery={controller.supplierQuery}
        supplierSearchMode={controller.supplierSearchMode}
        supplierStatus={controller.suppliers.length > 0 ? 'success' : 'idle'}
        filteredSupplierItems={controller.filteredSupplierItems}
        supplierId={controller.supplierId}
        onSupplierQueryChange={controller.setSupplierQuery}
        onSupplierModeChange={controller.setSupplierSearchMode}
        onSupplierClose={() => controller.setSupplierModalOpen(false)}
        onSupplierSelect={controller.onSupplierSelect}
      />
    </section>
  );
}
