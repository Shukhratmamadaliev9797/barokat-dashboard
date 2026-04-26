import {
  Button,
  DeleteIcon,
  EditIcon,
  EyeIcon,
  Global404State,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  InfoListTable,
  UsersIcon,
} from '@frontend-nx2/ui';
import { useSupplierReturnDetailController } from '../hooks';
import { SupplierReturnDetailDeleteModal } from './supplier-return-detail-delete-modal';
import { SupplierReturnDetailInfoSections } from './supplier-return-detail-info-sections';
import { SupplierReturnDetailPageHeader } from './supplier-return-detail-page-header';

export function SupplierReturnDetailPage() {
  const controller = useSupplierReturnDetailController();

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
      <SupplierReturnDetailPageHeader controller={controller} />

      {controller.detail ? (
        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
          <Button
            label="Ta'minotchi"
            tone="neutralMono"
            size="sm"
            icon={
              <span style={{ color: 'var(--color-green)' }}>
                <UsersIcon size={14} />
              </span>
            }
            onClick={() =>
              controller.navigate(`${controller.suppliersPath}/${controller.detail?.supplierId}`)
            }
          />
          <Button
            label="Akt-sverka"
            tone="neutralMono"
            size="sm"
            icon={
              <span style={{ color: 'var(--color-primary)' }}>
                <EyeIcon size={14} />
              </span>
            }
            onClick={() =>
              controller.navigate(
                `${controller.suppliersPath}/akt-sverka/${controller.detail?.supplierId}`,
              )
            }
          />
          <Button
            label="Tahrirlash"
            tone="neutralMono"
            size="sm"
            icon={
              <span style={{ color: 'var(--color-cyan-accent)' }}>
                <EditIcon size={14} />
              </span>
            }
            onClick={() =>
              controller.navigate(`${controller.returnsPath}/${controller.detail?.id}/edit`)
            }
          />
          <Button
            label="O'chirish"
            tone="neutralMono"
            size="sm"
            icon={
              <span style={{ color: 'var(--color-danger, #ef4444)' }}>
                <DeleteIcon size={14} />
              </span>
            }
            onClick={controller.requestDelete}
          />
        </div>
      ) : null}

      {!controller.detail ? (
        <Global404State onRetry={controller.retryLoad} retryLabel="Qayta urinish" />
      ) : (
        <>
          <SupplierReturnDetailInfoSections controller={controller} />
          <InfoListTable
            columns={controller.lineColumns}
            rows={controller.detail.lines}
            rowKey={(row) => row.id}
            emptyLabel="Mahsulotlar topilmadi"
            usePagination={false}
            showOrderColumn
          />
        </>
      )}

      <SupplierReturnDetailDeleteModal controller={controller} />
    </section>
  );
}
