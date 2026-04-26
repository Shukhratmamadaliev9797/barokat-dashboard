import {
  ArchiveConfirmModal,
  BackButton,
  Button,
  DeleteIcon,
  EditIcon,
  EyeIcon,
  Global404State,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  InfoListTable,
  PageHeader,
  SectionContainer,
  Typography,
  UsersIcon,
} from '@frontend-nx2/ui';
import { useSupplierDiscountDetailController } from '../hooks';
import { getDiscountedLinesColumns, getIncomingLinesColumns, formatDate, formatMoney } from '../utils';
import { SupplierDiscountInfoCard } from './supplier-discount-info-card';

export function SupplierDiscountDetailPage() {
  const controller = useSupplierDiscountDetailController();
  const incomingLinesColumns = getIncomingLinesColumns();
  const discountedLinesColumns = getDiscountedLinesColumns();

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

  if (!controller.detail) {
    return <Global404State onRetry={controller.retryLoad} retryLabel="Qayta urinish" />;
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Kirim chegirmasi"
        description="Chegirma hujjati tafsilotlari."
        breadcrumbItems={[
          { label: "Ta'minotchilar", onClick: () => controller.navigate(controller.suppliersPath) },
          { label: 'Chegirmalar', onClick: () => controller.navigate(controller.discountsPath) },
          { label: controller.detail.documentNumber || 'Tafsilot' },
        ]}
        action={<BackButton onClick={() => controller.navigate(controller.discountsPath)} />}
      />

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
            controller.navigate(
              `${controller.suppliersPath}/${controller.detail?.supplierId}`,
            )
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
              `${controller.supplierAktSverkaBasePath}/${controller.detail?.supplierId}`,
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
            controller.navigate(
              `${controller.discountsPath}/${controller.detail?.id}/edit`,
            )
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
          onClick={() => controller.setShowDeleteConfirm(true)}
        />
      </div>

      <SectionContainer label="Asosiy ma'lumotlar" containerClassName="!p-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <SupplierDiscountInfoCard label="Sana" value={formatDate(controller.detail.discountDate)} />
          <SupplierDiscountInfoCard label="Foydalanuvchi" value={controller.detail.confirmedBy?.trim() || '-'} />
        </div>
      </SectionContainer>

      <SectionContainer label="Ta'minotchi va kirim" containerClassName="!p-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <SupplierDiscountInfoCard
            label="Ta'minotchi"
            value={controller.supplierName}
            onClick={() =>
              controller.navigate(`${controller.suppliersPath}/${controller.detail?.supplierId}`)
            }
          />
          <SupplierDiscountInfoCard
            label="Kirim hujjati"
            value={controller.detail.purchaseReceiptNumber || `KIR-${controller.detail.purchaseReceiptId}`}
            onClick={() =>
              controller.navigate(`${controller.incomingPath}/${controller.detail?.purchaseReceiptId}`)
            }
          />
        </div>
      </SectionContainer>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)]">
        <div className="space-y-2">
          <Typography variant="label" tone="title">Kirim mahsulotlari</Typography>
          <InfoListTable
            columns={incomingLinesColumns}
            rows={controller.lines}
            rowKey={(row) => row.id}
            isLoading={controller.fallbackLinesLoading}
            loadingLabel="Yuklanmoqda..."
            emptyLabel="Mahsulot topilmadi"
            usePagination={false}
            showOrderColumn={false}
          />
        </div>

        <SectionContainer label="Hisob-kitob" containerClassName="!p-3">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <SupplierDiscountInfoCard label="Umumiy kirim summasi" value={formatMoney(controller.detail.oldTotalAmount)} />
            <SupplierDiscountInfoCard label="Chegirma foizi" value={controller.detail.discountPercent} />
            <SupplierDiscountInfoCard label="Hisoblangan umumiy kirim narxi" value={formatMoney(controller.detail.newTotalAmount)} />
          </div>
        </SectionContainer>

        <div className="space-y-2">
          <Typography variant="label" tone="title">Chegirma qo'llanadigan mahsulotlar</Typography>
          <InfoListTable
            columns={discountedLinesColumns}
            rows={controller.lines}
            rowKey={(row) => row.id}
            isLoading={controller.fallbackLinesLoading}
            loadingLabel="Yuklanmoqda..."
            emptyLabel="Mahsulot topilmadi"
            usePagination={false}
            showOrderColumn={false}
          />
        </div>
      </div>

      <SectionContainer label="Qo'shimcha ma'lumotlar" containerClassName="!p-3">
        <SupplierDiscountInfoCard label="Izoh" value={controller.detail.notes?.trim() || '-'} />
      </SectionContainer>

      <ArchiveConfirmModal
        isOpen={controller.showDeleteConfirm}
        isLoading={controller.deleting}
        status="danger"
        title="Chegirmani o'chirish"
        message={`${controller.detail.documentNumber} hujjatini hard delete qilmoqchimisiz?`}
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => {
          if (controller.deleting) return;
          controller.setShowDeleteConfirm(false);
        }}
        onConfirm={() => void controller.confirmDelete()}
      />
    </section>
  );
}
