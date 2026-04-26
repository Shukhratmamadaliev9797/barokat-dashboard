import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
} from '@frontend-nx2/ui';
import { SupplierAktSverkaFilters } from './supplier-akt-sverka-filters';
import { SupplierAktSverkaPageHeader } from './supplier-akt-sverka-page-header';
import { SupplierAktSverkaTable } from './supplier-akt-sverka-table';
import { useSupplierAktSverkaPage } from '../hooks';

export function SupplierAktSverkaPage() {
  const controller = useSupplierAktSverkaPage();

  if (controller.loading) {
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
      <SupplierAktSverkaPageHeader
        onOpenSuppliers={() => controller.navigate(controller.paths.suppliersPath)}
        onOpenAktSverka={() => controller.navigate(controller.paths.aktSverkaPath)}
      />

      <SupplierAktSverkaFilters
        query={controller.query}
        onQueryChange={controller.setQuery}
      />

      <SupplierAktSverkaTable
        rows={controller.rows}
        loading={false}
        onRowOpen={(supplierId) =>
          controller.navigate(`${controller.paths.aktSverkaPath}/${supplierId}`)
        }
      />
    </section>
  );
}
