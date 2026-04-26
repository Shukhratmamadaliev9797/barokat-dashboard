import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
} from '@frontend-nx2/ui';
import { useSupplierDetailController } from '../hooks';
import { SupplierDetailBalance } from './supplier-detail-balance';
import { SupplierDetailHeader } from './supplier-detail-header';
import { SupplierDetailMainInfo } from './supplier-detail-main-info';
import { SupplierDetailModals } from './supplier-detail-modals';

export function SupplierDetailPage() {
  const controller = useSupplierDetailController();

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
      <SupplierDetailHeader controller={controller} />
      <SupplierDetailMainInfo controller={controller} />
      <SupplierDetailBalance controller={controller} />
      <SupplierDetailModals controller={controller} />
    </section>
  );
}
