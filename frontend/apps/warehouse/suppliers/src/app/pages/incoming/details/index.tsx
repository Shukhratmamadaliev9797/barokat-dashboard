import {
  BackButton,
  Global404State,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
} from '@frontend-nx2/ui';
import {
  IncomingDetailActions,
  IncomingDetailBlockModal,
  IncomingDetailDeleteModal,
  IncomingDetailLinesTable,
  IncomingDetailPageHeader,
  IncomingDetailSummary,
} from './components';
import {
  useIncomingDetailController,
  useIncomingDetailGuardActions,
} from './hooks';

export function InventoryIncomingDetailPage() {
  const controller = useIncomingDetailController();
  const detail = controller.detail;

  const guardActions = useIncomingDetailGuardActions({
    detailId: detail?.id,
    onNavigateEdit: (id) => controller.navigate(`/suppliers/incoming/${id}/edit`),
    onDeleted: () => controller.navigate('/suppliers/incoming'),
  });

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

  if (!detail) {
    return <Global404State onRetry={controller.retryLoad} retryLabel="Qayta urinish" />;
  }

  return (
    <section className="space-y-4">
      <IncomingDetailPageHeader
        onOpenSuppliers={() => controller.navigate('/suppliers')}
        onOpenIncomingList={() => controller.navigate('/suppliers/incoming')}
        action={<BackButton onClick={() => controller.navigate('/suppliers/incoming')} />}
      />

      <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
        <IncomingDetailActions
          onOpenSupplier={() => {
            if (Number(detail.supplierId ?? 0) > 0) {
              controller.navigate(`/suppliers/${detail.supplierId}`);
            }
          }}
          onOpenActSverka={() => {
            if (Number(detail.supplierId ?? 0) > 0) {
              controller.navigate(`/suppliers/akt-sverka/${detail.supplierId}`);
            }
          }}
          onEdit={() => void guardActions.checkEdit()}
          onDelete={() => void guardActions.checkDelete()}
        />
      </div>

      <IncomingDetailSummary
        detail={detail}
        supplierName={controller.supplierName}
        onOpenSupplier={() => {
          if (Number(detail.supplierId ?? 0) > 0) {
            controller.navigate(`/suppliers/${detail.supplierId}`);
          }
        }}
        confirmedByDisplay={controller.confirmedByDisplay}
        totalQuantity={controller.totalQuantity}
        totalIncomingAmount={controller.totalIncomingAmount}
      />

      <IncomingDetailLinesTable
        detail={detail}
        productNameByVariantId={controller.productNameByVariantId}
        variantMetaByVariantId={controller.variantMetaByVariantId}
      />

      <IncomingDetailDeleteModal
        isOpen={guardActions.showDeleteConfirm}
        isLoading={guardActions.isDeleting}
        onClose={() => guardActions.setShowDeleteConfirm(false)}
        onConfirm={() => void guardActions.confirmDelete()}
      />

      <IncomingDetailBlockModal
        isOpen={guardActions.editBlockInfo !== null}
        status="warning"
        title="Tahrirlab bo'lmaydi"
        reasons={guardActions.shortEditBlockReasons}
        onClose={() => guardActions.setEditBlockInfo(null)}
      />

      <IncomingDetailBlockModal
        isOpen={guardActions.deleteBlockInfo !== null}
        status="danger"
        title="O'chirib bo'lmaydi"
        reasons={guardActions.shortDeleteBlockReasons}
        onClose={() => guardActions.setDeleteBlockInfo(null)}
      />
    </section>
  );
}
