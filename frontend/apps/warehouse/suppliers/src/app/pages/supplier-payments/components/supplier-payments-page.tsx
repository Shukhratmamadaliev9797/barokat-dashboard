import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
} from '@frontend-nx2/ui';
import { SupplierIncomingPaymentCreateModal } from './create-modal-incoming';
import { SupplierOutgoingPaymentCreateModal } from './create-modal-outgoing';
import { SupplierPaymentsDeleteModal } from './supplier-payments-delete-modal';
import { SupplierPaymentsDetailsModal } from './supplier-payments-details-modal';
import { SupplierPaymentsFilters } from './supplier-payments-filters';
import { SupplierPaymentsPageHeader } from './supplier-payments-page-header';
import { SupplierPaymentsTable } from './supplier-payments-table';
import { useSupplierPaymentsPageController } from '../hooks';
import type { SupplierPaymentsPageProps } from '../types';

export function SupplierPaymentsPage({
  autoOpenCreate = false,
  textKeyPrefix = 'app.suppliers.paymentPage',
  transactionDirection = 'DEBIT',
}: SupplierPaymentsPageProps) {
  const controller = useSupplierPaymentsPageController({
    autoOpenCreate,
    textKeyPrefix,
    transactionDirection,
  });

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
      <SupplierPaymentsPageHeader
        textKeyPrefix={controller.textKeyPrefix}
        transactionDirection={controller.transactionDirection}
        onOpenSuppliers={() => controller.navigate(controller.suppliersPath)}
        onOpenCurrent={() => controller.navigate(controller.currentPaymentsPath)}
        onCreate={() => {
          controller.setEditingPaymentRow(null);
          controller.setIsCreateOpen(true);
        }}
      />

      <SupplierPaymentsFilters
        supplierNameFilter={controller.supplierNameFilter}
        paymentTypeFilter={controller.paymentTypeFilter}
        fromDate={controller.fromDate}
        toDate={controller.toDate}
        onSupplierNameChange={controller.setSupplierNameFilter}
        onPaymentTypeChange={controller.setPaymentTypeFilter}
        onFromDateChange={controller.setFromDate}
        onToDateChange={controller.setToDate}
        onReset={controller.resetFilters}
      />

      <SupplierPaymentsTable
        textKeyPrefix={controller.textKeyPrefix}
        rows={controller.filteredRows}
        isLoading={false}
        onOpen={controller.setDetailsRow}
        onOpenSupplier={(row) =>
          controller.navigate(`${controller.suppliersPath}/${row.supplierId}`)
        }
        onOpenActSverka={(row) =>
          controller.navigate(
            `${controller.supplierAktSverkaBasePath}/${row.supplierId}`,
          )
        }
        onEdit={(row) => {
          controller.setEditingPaymentRow(row);
          controller.setIsCreateOpen(true);
        }}
        onDelete={controller.requestDelete}
      />

      <SupplierPaymentsDetailsModal
        textKeyPrefix={controller.textKeyPrefix}
        row={controller.detailsRow}
        onClose={() => controller.setDetailsRow(null)}
        onOpenSupplier={(row) =>
          controller.navigate(`${controller.suppliersPath}/${row.supplierId}`)
        }
        onOpenActSverka={(row) =>
          controller.navigate(
            `${controller.supplierAktSverkaBasePath}/${row.supplierId}`,
          )
        }
        onEdit={(row) => {
          controller.setEditingPaymentRow(row);
          controller.setDetailsRow(null);
          controller.setIsCreateOpen(true);
        }}
        onDelete={(row) => {
          controller.setDetailsRow(null);
          controller.requestDelete(row);
        }}
      />

      {controller.transactionDirection === 'DEBIT' ? (
        <SupplierIncomingPaymentCreateModal
          isOpen={controller.isCreateOpen}
          apiBase={controller.apiBase}
          suppliers={controller.suppliers}
          currentUser={controller.currentUser}
          editingPaymentRow={controller.editingPaymentRow}
          onClose={() => {
            controller.setIsCreateOpen(false);
            controller.setEditingPaymentRow(null);
          }}
          onCreated={controller.onCreated}
        />
      ) : (
        <SupplierOutgoingPaymentCreateModal
          isOpen={controller.isCreateOpen}
          apiBase={controller.apiBase}
          suppliers={controller.suppliers}
          currentUser={controller.currentUser}
          editingPaymentRow={controller.editingPaymentRow}
          onClose={() => {
            controller.setIsCreateOpen(false);
            controller.setEditingPaymentRow(null);
          }}
          onCreated={controller.onCreated}
        />
      )}

      <SupplierPaymentsDeleteModal
        target={controller.deleteTargetRow}
        deleting={controller.isDeleting}
        onClose={() => controller.setDeleteTargetRow(null)}
        onConfirm={() => void controller.deletePayment()}
      />
    </section>
  );
}
