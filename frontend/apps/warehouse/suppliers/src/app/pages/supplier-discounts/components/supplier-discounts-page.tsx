import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
} from '@frontend-nx2/ui';
import { SupplierDiscountsDeleteModal } from './supplier-discounts-delete-modal';
import { SupplierDiscountsFilters } from './supplier-discounts-filters';
import { SupplierDiscountsPageHeader } from './supplier-discounts-page-header';
import { SupplierDiscountsTable } from './supplier-discounts-table';
import { useSupplierDiscountsPageController } from '../hooks';

export function SupplierDiscountsPage() {
  const controller = useSupplierDiscountsPageController();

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
      <SupplierDiscountsPageHeader
        onOpenSuppliers={() => controller.navigate(controller.suppliersPath)}
        onOpenDiscounts={() => controller.navigate(controller.discountsPath)}
        onCreate={() => controller.navigate(`${controller.discountsPath}/new`)}
      />

      <SupplierDiscountsFilters
        query={controller.query}
        onQueryChange={controller.setQuery}
        onReset={() => controller.setQuery('')}
      />

      <SupplierDiscountsTable
        rows={controller.filteredRows}
        onOpen={(id) => controller.navigate(`${controller.discountsPath}/${id}`)}
        onOpenSupplier={(row) =>
          controller.navigate(`${controller.suppliersPath}/${row.supplierId}`)
        }
        onOpenActSverka={(row) =>
          controller.navigate(
            `${controller.supplierAktSverkaBasePath}/${row.supplierId}`,
          )
        }
        onEdit={(id) => controller.navigate(`${controller.discountsPath}/${id}/edit`)}
        onDelete={(row) => controller.setDeleteTarget(row)}
      />

      <SupplierDiscountsDeleteModal
        target={controller.deleteTarget}
        deleting={controller.deleting}
        onClose={() => {
          if (controller.deleting) return;
          controller.setDeleteTarget(null);
        }}
        onConfirm={() => void controller.confirmDelete()}
      />
    </section>
  );
}
