import {
  Global404State,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  SupplierSearchModal,
} from '@frontend-nx2/ui';
import type { SupplierFinancialTransactionItem } from '../types';
import { SupplierAktSverkaDetailFilters } from './supplier-akt-sverka-detail-filters';
import { SupplierAktSverkaDetailLedgerTable } from './supplier-akt-sverka-detail-ledger-table';
import { SupplierAktSverkaDetailPageHeader } from './supplier-akt-sverka-detail-page-header';
import { useSupplierAktSverkaDetailController } from '../hooks';

export function SupplierAktSverkaDetailPage() {
  const controller = useSupplierAktSverkaDetailController();

  const handleOperationClick = (item: SupplierFinancialTransactionItem) => {
    const referenceId = Number(item.referenceId ?? 0);
    if (referenceId <= 0) return;

    const refType = String(item.referenceType ?? '').toLowerCase();
    if (refType === 'purchase_receipt') {
      controller.navigate(`${controller.paths.suppliersPath}/incoming/${referenceId}`);
      return;
    }
    if (refType === 'supplier_return') {
      controller.navigate(`${controller.paths.suppliersPath}/returns/${referenceId}`);
      return;
    }
    if (refType === 'supplier_discount') {
      controller.navigate(`${controller.paths.suppliersPath}/discounts/${referenceId}`);
      return;
    }
    if (refType === 'supplier_payment') {
      const paymentsPath =
        item.direction === 'DEBIT'
          ? controller.paths.incomingPaymentsPath
          : controller.paths.outgoingPaymentsPath;
      controller.navigate(paymentsPath, { state: { openPaymentId: referenceId } });
    }
  };

  if (controller.loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (controller.loadError) {
    if (/not found|topilmadi|404/i.test(controller.loadError)) {
      return <Global404State onRetry={controller.retryLoad} retryLabel="Qayta urinish" />;
    }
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
      <SupplierAktSverkaDetailPageHeader
        heading={controller.heading}
        onOpenSuppliers={() => controller.navigate(controller.paths.suppliersPath)}
        onOpenList={() => controller.navigate(controller.paths.aktSverkaPath)}
        onPrint={controller.handlePrint}
        onBack={() => controller.navigate(controller.paths.aktSverkaPath)}
        disablePrint={!controller.supplierId || controller.loadingReport}
      />

      <SupplierAktSverkaDetailFilters
        heading={controller.heading}
        dateFrom={controller.dateFrom}
        dateTo={controller.dateTo}
        onOpenSupplierSearch={() => controller.setIsSupplierSearchOpen(true)}
        onDateFromChange={controller.setDateFrom}
        onDateToChange={controller.setDateTo}
      />

      <SupplierAktSverkaDetailLedgerTable
        heading={controller.heading}
        loadingReport={controller.loadingReport}
        rows={controller.orderedTransactions}
        summary={controller.summary}
        onOperationClick={handleOperationClick}
      />

      <SupplierSearchModal
        isOpen={controller.isSupplierSearchOpen}
        query={controller.supplierSearchQuery}
        mode={controller.supplierSearchMode}
        status={controller.supplierSearchStatus}
        items={controller.supplierSearchItems}
        selectedId={controller.supplierId || null}
        onQueryChange={controller.setSupplierSearchQuery}
        onModeChange={controller.setSupplierSearchMode}
        onClose={() => controller.setIsSupplierSearchOpen(false)}
        onSelect={(item) => {
          controller.setIsSupplierSearchOpen(false);
          if (item.id === controller.supplierId) return;
          controller.navigate(`${controller.paths.aktSverkaPath}/${item.id}`);
        }}
      />
    </section>
  );
}
