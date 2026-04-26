import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
} from '@frontend-nx2/ui';
import { useSupplierReturnsPageController } from '../hooks';
import { SupplierReturnsDeleteModal } from './supplier-returns-delete-modal';
import { SupplierReturnsFilters } from './supplier-returns-filters';
import { SupplierReturnsPageHeader } from './supplier-returns-page-header';
import { SupplierReturnsTable } from './supplier-returns-table';

export function SupplierReturnsPage() {
  const controller = useSupplierReturnsPageController();

  if (controller.isLoading) {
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
      <SupplierReturnsPageHeader
        suppliersPath={controller.suppliersPath}
        returnsPath={controller.returnsPath}
        onOpenPath={controller.navigate}
      />

      <SupplierReturnsFilters
        supplierSearch={controller.supplierSearch}
        paymentType={controller.paymentType}
        dateFrom={controller.dateFrom}
        dateTo={controller.dateTo}
        onSupplierSearchChange={controller.setSupplierSearch}
        onPaymentTypeChange={controller.setPaymentType}
        onDateFromChange={controller.setDateFrom}
        onDateToChange={controller.setDateTo}
        onReset={controller.resetFilters}
      />

      <SupplierReturnsTable
        rows={controller.rows}
        isLoading={false}
        suppliersPath={controller.suppliersPath}
        returnsPath={controller.returnsPath}
        onOpenPath={controller.navigate}
        onDelete={controller.requestDelete}
      />

      <SupplierReturnsDeleteModal
        deleteTargetId={controller.deleteTargetId}
        isDeleting={controller.isDeleting}
        onClose={() => controller.setDeleteTargetId(null)}
        onConfirm={() => void controller.deleteReturn()}
      />
    </section>
  );
}
