import {
  BackButton,
  DeleteIcon,
  EditIcon,
  GlobalErrorState,
  GlobalLoadingState,
  IconOutlineButton,
  PageHeader,
} from '@frontend-nx2/ui';
import { FormProvider, useForm } from 'react-hook-form';
import { ImageUploadSection } from '../../books/create/components/image-upload-section';
import { ProductsBarcodeSection } from '../create/components/products-barcode-section';
import { ProductsBaseInfoSection } from '../create/components/products-base-info-section';
import { ProductsVisibilitySection } from '../create/components/products-visibility-section';
import { useProductsEditController } from './hooks/use-products-edit-controller';

export function ProductsEditPage() {
  const formMethods = useForm({
    defaultValues: {
      name: '',
      mainCategoryName: '',
      marking: '',
      unit: 'dona',
      warningQuantity: '',
      productName: '',
      publisherName: '',
      barcodeType: 'book_barcode',
      barcode: '',
    },
  });
  const controller = useProductsEditController({
    setError: formMethods.setError,
    clearErrors: formMethods.clearErrors,
  });
  const cardStyle = {
    backgroundColor: 'var(--color-panel-strong)',
    borderColor: 'var(--color-white-faint)',
  } as const;

  if (controller.isLoading) {
    return <GlobalLoadingState rows={2} />;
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
        title="Tovarni tahrirlash"
        description="Tovar ma'lumotlarini yangilang."
        breadcrumbItems={[
          {
            label: "Tovarlar ro'yxati",
            onClick: () => controller.navigate('/main-warehouse/products'),
          },
          {
            label: String(detail.title ?? 'Tovar'),
            onClick: () =>
              controller.navigate(`/main-warehouse/products/${detail.variantId}`),
          },
          { label: 'Tahrirlash' },
        ]}
        action={
          <BackButton
            onClick={() =>
              controller.navigate(`/main-warehouse/products/${detail.variantId}`)
            }
          />
        }
      />

      <FormProvider {...formMethods}>
        <form
          className="space-y-5"
          onSubmit={controller.onSubmit}
          autoComplete="off"
        >
          <ProductsBaseInfoSection
            controller={controller}
            cardStyle={cardStyle}
          />
          <ProductsBarcodeSection
            controller={controller}
            cardStyle={cardStyle}
          />
          <ImageUploadSection
            t={controller.t}
            cardStyle={cardStyle}
            images={controller.imagePicker.images}
            imageCount={controller.imagePicker.imageCount}
            addImages={controller.imagePicker.addImages}
            removeImage={controller.imagePicker.removeImage}
            reorderImages={controller.imagePicker.reorderImages}
            existingImages={controller.existingImageUrls}
            reorderExistingImages={(sourceUrl, targetUrl) =>
              controller.setExistingImageUrls((prev) => {
                if (sourceUrl === targetUrl) return prev;
                const sourceIndex = prev.findIndex((item) => item === sourceUrl);
                const targetIndex = prev.findIndex((item) => item === targetUrl);
                if (sourceIndex < 0 || targetIndex < 0) return prev;
                const next = [...prev];
                const [moved] = next.splice(sourceIndex, 1);
                next.splice(targetIndex, 0, moved);
                return next;
              })
            }
            removeExistingImage={(url) =>
              controller.setExistingImageUrls((prev) =>
                prev.filter((item) => item !== url),
              )
            }
            resolveImageCandidates={controller.resolveImageCandidates}
          />
          <ProductsVisibilitySection
            controller={controller}
            cardStyle={cardStyle}
          />

          <div className="flex items-center justify-end gap-3">
            <IconOutlineButton
              label="Bekor qilish"
              size="sm"
              type="button"
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={() =>
                controller.navigate(`/main-warehouse/products/${detail.variantId}`)
              }
            />
            <IconOutlineButton
              label={controller.isSaving ? 'Saqlanmoqda...' : 'Saqlash'}
              size="sm"
              type="submit"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              disabled={controller.isSaving}
            />
          </div>
        </form>
      </FormProvider>
    </section>
  );
}
