import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
} from '@frontend-nx2/ui';
import { SupplierCreateForm } from './supplier-create-form';
import { SupplierCreatePageHeader } from './supplier-create-page-header';
import { useSupplierCreateController } from '../hooks';

export function SupplierCreatePage() {
  const controller = useSupplierCreateController();

  if (controller.loadingInitial) {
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
      <SupplierCreatePageHeader
        isEditMode={controller.isEditMode}
        onOpenSuppliers={controller.openSuppliers}
        onBack={controller.cancel}
      />
      <SupplierCreateForm controller={controller} onSubmit={controller.submit} />
    </section>
  );
}
