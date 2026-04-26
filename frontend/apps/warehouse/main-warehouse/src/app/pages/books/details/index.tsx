import {
  ContainerCard,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  SectionContainer,
  Typography,
  useToast,
} from '@frontend-nx2/ui';
import 'react-photo-view/dist/react-photo-view.css';
import { InventoryDetailColumns } from './components/inventory-detail-columns';
import { InventoryDetailHeader } from './components/inventory-detail-header';
import { InventoryDetailImages } from './components/inventory-detail-images';
import { InventoryDetailIncomingTable } from './components/inventory-detail-incoming-table';
import { InventoryDetailPriceCards } from './components/inventory-detail-price-cards';
import { InventoryHardDeleteModals } from './components/inventory-hard-delete-modals';
import { useInventoryDetailController } from './components/use-inventory-detail-controller';
import { useInventoryHardDelete } from './hooks/use-inventory-hard-delete';

export function InventoryDetailPage() {
  const controller = useInventoryDetailController();
  const toast = useToast();
  const hardDelete = useInventoryHardDelete({
    t: controller.t,
    toast,
    onDeleted: () => controller.navigate('/main-warehouse/inventory'),
  });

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

  if (!controller.item) return null;

  const isProduct = controller.item.itemType === 'product';
  const latestBatch = controller.item.batches[0];
  const latestCurrency = latestBatch?.purchaseCurrency ?? 'UZS';
  const latestRetailPrice = latestBatch?.retailPrice || controller.item.retailPrice || '0';
  const latestWholesalePrice =
    latestBatch?.wholesalePrice || controller.item.wholesalePrice || '0';
  const latestAveragePrice = latestBatch?.salePrice || controller.item.averagePrice || '0';

  return (
    <section className="space-y-5">
      <InventoryDetailHeader
        title={controller.item.title}
        onBack={controller.goBack}
        onEdit={() => controller.navigate(`/main-warehouse/inventory/${controller.item!.id}/edit`)}
        onAddVariant={() =>
          controller.navigate(`/main-warehouse/inventory/${controller.item!.id}/add-variant`)
        }
        onActSverka={() =>
          controller.navigate(`/main-warehouse/product-akt-sverka/${controller.item!.id}`)
        }
        onDelete={() => hardDelete.requestHardDelete(controller.item!.id)}
        isProduct={isProduct}
      />

      <SectionContainer label="Umumiy ma'lumotlar">
        <InventoryDetailColumns
          item={controller.item}
          updatingToggle={controller.updatingToggle}
          onToggleFlag={controller.toggleFlag}
        />
      </SectionContainer>

      {!isProduct ? (
        <SectionContainer label="Tavsif">
          <ContainerCard>
            <Typography variant="p" tone="muted" className="text-[30px] leading-[1.72]">
              {controller.item.description || '-'}
            </Typography>
          </ContainerCard>
        </SectionContainer>
      ) : null}

      <InventoryDetailImages
        title={controller.item.title}
        imageUrls={controller.item.imageUrls}
        imageCandidates={controller.imageCandidates}
        onImageError={controller.handleImageError}
      />

      <InventoryDetailPriceCards
        retailPrice={latestRetailPrice}
        wholesalePrice={latestWholesalePrice}
        averagePrice={latestAveragePrice}
        currency={latestCurrency}
      />

      <InventoryDetailIncomingTable
        rows={controller.item.batches}
        onOpenReceipt={(receiptId) => controller.navigate(`/suppliers/incoming/${receiptId}`)}
      />

      <InventoryHardDeleteModals
        isDeleteOpen={hardDelete.hardDeleteTargetId !== null}
        onCloseDelete={() => hardDelete.setHardDeleteTargetId(null)}
        onConfirmDelete={hardDelete.confirmHardDelete}
        isDeleting={hardDelete.isHardDeleting}
        cancelLabel={hardDelete.cancelLabel}
        loadingLabel={hardDelete.loadingLabel}
        blockedReasons={hardDelete.hardDeleteBlockedReasons}
        onCloseBlocked={() => hardDelete.setHardDeleteBlockedReasons([])}
      />
    </section>
  );
}
