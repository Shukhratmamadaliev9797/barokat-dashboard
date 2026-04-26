import {
  ArchiveConfirmModal,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
} from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import { IncomingFilters } from './incoming-filters';
import { IncomingTable } from './incoming-table';
import { IncomingBlockModal } from './incoming-block-modal';
import { IncomingPageHeader } from './incoming-page-header';
import { useIncomingPageController } from '../hooks';

export function InventoryIncomingPage() {
  const { t } = useTranslation();
  const controller = useIncomingPageController();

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
      <IncomingPageHeader
        pageTitle={controller.pageTitle}
        addIncomingLabel={controller.addIncomingLabel}
        onOpenSuppliers={controller.openSuppliersPage}
        onOpenIncomingPage={controller.openIncomingPage}
        onOpenCreatePage={controller.openCreatePage}
      />

      <IncomingFilters
        supplierSearch={controller.supplierSearch}
        paymentTypeFilter={controller.paymentTypeFilter}
        dateFrom={controller.dateFrom}
        dateTo={controller.dateTo}
        onSupplierSearchChange={controller.setSupplierSearch}
        onPaymentTypeChange={controller.setPaymentTypeFilter}
        onFromDateChange={controller.setDateFrom}
        onToDateChange={controller.setDateTo}
        onReset={controller.resetFilters}
      />

      <IncomingTable
        rows={controller.filteredRows}
        isLoading={false}
        loadingLabel={t('common.loading')}
        emptyLabel={controller.emptyStateText}
        onRowOpen={controller.openDetailsPage}
        onOpenSupplier={(supplierId) =>
          controller.navigate(`${controller.suppliersPath}/${supplierId}`)
        }
        onOpenActSverka={(supplierId) =>
          controller.navigate(`${controller.suppliersPath}/akt-sverka/${supplierId}`)
        }
        onEdit={controller.handleEdit}
        onDelete={controller.handleDelete}
      />

      <IncomingBlockModal
        isOpen={controller.editBlockInfo !== null}
        onClose={() => controller.setEditBlockInfo(null)}
        title="Tahrirlab bo'lmaydi"
        status="warning"
        message="Bu kirimni hozircha tahrirlab bo'lmaydi. Sababi:"
        reasons={controller.shortEditBlockReasons}
        fallbackText="Tahrirlashga ruxsat berilmadi."
      />

      <IncomingBlockModal
        isOpen={controller.deleteBlockInfo !== null}
        onClose={() => controller.setDeleteBlockInfo(null)}
        title="O'chirib bo'lmaydi"
        status="danger"
        message="Bu kirimni hozircha o'chirib bo'lmaydi. Sababi:"
        reasons={controller.shortDeleteBlockReasons}
        fallbackText="O'chirishga ruxsat berilmadi."
      />

      <ArchiveConfirmModal
        isOpen={controller.deleteTargetId !== null}
        isLoading={controller.isDeleting}
        status="danger"
        title="Kirimni o'chirish"
        message="Ushbu kirimni o'chirmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi."
        cancelLabel={t('common.cancel')}
        confirmLabel="O'chirish"
        loadingLabel={t('common.loading')}
        onClose={() => controller.setDeleteTargetId(null)}
        onConfirm={() => void controller.confirmDelete()}
      />
    </section>
  );
}

export { InventoryIncomingPage as IncomingPage };
