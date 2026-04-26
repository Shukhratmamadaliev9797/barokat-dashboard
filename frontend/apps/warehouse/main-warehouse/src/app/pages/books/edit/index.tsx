import { useEffect } from 'react';
import {
  BackButton,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  PageHeader,
} from '@frontend-nx2/ui';
import { useForm } from 'react-hook-form';
import { useInventoryEditController } from './hooks/use-inventory-edit-controller';
import { InventoryEditForm } from './components/inventory-edit-form';

export function InventoryEditPage() {
  const controller = useInventoryEditController();
  const formMethods = useForm();

  useEffect(() => {
    formMethods.reset({
      fullDescriptionUz: controller.editData?.description ?? '',
    });
  }, [controller.editData?.description, formMethods]);

  if (controller.isLoading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (controller.loadError) {
    if (controller.loadError.type === 'network') {
      return (
        <GlobalNetworkErrorState
          onRetry={controller.retryLoad}
          retryLabel="Qayta urinish"
        />
      );
    }
    return (
      <GlobalErrorState
        description={controller.loadError.message}
        onRetry={controller.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  if (!controller.editData) {
    return (
      <GlobalErrorState
        description={controller.error || controller.t('common.error')}
        onRetry={controller.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }
  const detail = controller.editData;

  return (
    <section className="space-y-4">
      <PageHeader
        title={controller.t('app.inventory.editAction')}
        breadcrumbItems={[
          {
            label: "Kitoblar ro'yxati",
            onClick: () => controller.navigate('/main-warehouse/inventory'),
          },
          {
            label: String(detail.title ?? controller.t('app.inventory.editAction')),
            onClick: () =>
              controller.navigate(`/main-warehouse/inventory/${detail.variantId}`),
          },
          { label: controller.t('app.inventory.editAction') },
        ]}
        description="Variant ma'lumotlarini yangilang."
        action={
          <BackButton
            onClick={() =>
              controller.navigate(`/main-warehouse/inventory/${detail.variantId}`)
            }
          />
        }
      />
      <InventoryEditForm controller={controller} detail={detail} formMethods={formMethods} />
    </section>
  );
}
